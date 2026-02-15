import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

const IGNORE_PATTERNS = [
  'node_modules', '.git', 'dist', '.cache', '.config',
  '.local', '.upm', '__pycache__', '.replit',
  'generated-icon.png', 'package-lock.json',
  '.nix', 'replit.nix', '.replit'
];

function shouldIgnore(filePath: string): boolean {
  const parts = filePath.split('/');
  return parts.some(part => IGNORE_PATTERNS.includes(part));
}

function getAllFiles(dir: string, base: string = ''): string[] {
  const files: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const relPath = base ? `${base}/${entry.name}` : entry.name;
    if (shouldIgnore(relPath)) continue;
    if (entry.isDirectory()) {
      files.push(...getAllFiles(path.join(dir, entry.name), relPath));
    } else {
      files.push(relPath);
    }
  }
  return files;
}

async function main() {
  const octokit = await getGitHubClient();

  const { data: user } = await octokit.users.getAuthenticated();
  console.log(`Authenticated as: ${user.login}`);

  const repoName = 'autoit-app';
  let repoExists = false;

  try {
    await octokit.repos.get({ owner: user.login, repo: repoName });
    repoExists = true;
    console.log(`Repository ${repoName} already exists`);
  } catch {
    repoExists = false;
  }

  if (!repoExists) {
    await octokit.repos.createForAuthenticatedUser({
      name: repoName,
      description: 'AutoIT App - Autonomous IT Market Research Dashboard',
      private: false,
      auto_init: false,
    });
    console.log(`Created repository: ${user.login}/${repoName}`);
  }

  const projectDir = '/home/runner/workspace';
  const files = getAllFiles(projectDir);
  console.log(`Found ${files.length} files to push`);

  // Determine the default branch and get parent SHA
  let parentSha: string | undefined;
  let defaultBranch = 'main';
  
  try {
    const { data: repoData } = await octokit.repos.get({ owner: user.login, repo: repoName });
    defaultBranch = repoData.default_branch;
  } catch {}

  try {
    const { data: ref } = await octokit.git.getRef({
      owner: user.login,
      repo: repoName,
      ref: `heads/${defaultBranch}`,
    });
    parentSha = ref.object.sha;
  } catch {
    // Empty repo - create initial commit via contents API
    console.log('Initializing empty repository...');
    const readmePath = path.join(projectDir, 'README.md');
    const readmeContent = fs.readFileSync(readmePath).toString('base64');
    await octokit.repos.createOrUpdateFileContents({
      owner: user.login,
      repo: repoName,
      path: 'README.md',
      message: 'Initial commit',
      content: readmeContent,
    });
    // Re-fetch default branch after init
    const { data: repoData } = await octokit.repos.get({ owner: user.login, repo: repoName });
    defaultBranch = repoData.default_branch;
    const { data: ref } = await octokit.git.getRef({
      owner: user.login,
      repo: repoName,
      ref: `heads/${defaultBranch}`,
    });
    parentSha = ref.object.sha;
    console.log(`Repository initialized on branch: ${defaultBranch}`);
  }

  const blobs: { path: string; sha: string; mode: string; type: string }[] = [];

  for (const filePath of files) {
    const fullPath = path.join(projectDir, filePath);
    const content = fs.readFileSync(fullPath);
    const base64Content = content.toString('base64');

    const { data: blob } = await octokit.git.createBlob({
      owner: user.login,
      repo: repoName,
      content: base64Content,
      encoding: 'base64',
    });

    blobs.push({
      path: filePath,
      sha: blob.sha,
      mode: '100644',
      type: 'blob',
    });
  }

  console.log(`Created ${blobs.length} blobs`);

  const { data: tree } = await octokit.git.createTree({
    owner: user.login,
    repo: repoName,
    tree: blobs as any,
  });

  const { data: commit } = await octokit.git.createCommit({
    owner: user.login,
    repo: repoName,
    message: 'AutoIT App - Autonomous IT Market Research Dashboard',
    tree: tree.sha,
    parents: parentSha ? [parentSha] : [],
  });

  await octokit.git.updateRef({
    owner: user.login,
    repo: repoName,
    ref: `heads/${defaultBranch}`,
    sha: commit.sha,
    force: true,
  });

  console.log(`Pushed to https://github.com/${user.login}/${repoName}`);
}

main().catch(err => {
  console.error('Failed:', err.message);
  process.exit(1);
});
