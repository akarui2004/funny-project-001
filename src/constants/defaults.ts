import path from 'path';
import { resolveRootDir } from 'src/utils/resolve-project-root';

const APP_UUID_NAMESPACE = '01a27335-f5fd-72fc-b128-3dc28dbef782';

const ROOT_DIR = resolveRootDir(__dirname, '.app_root');
const CONFIG_DIR = path.resolve(ROOT_DIR, 'config');
const SRC_DIR = path.resolve(ROOT_DIR, 'src');
const APP_DIR = path.resolve(SRC_DIR, 'app');
const LOGS_DIR = path.resolve(ROOT_DIR, 'logs');
const MIGRATION_DIR = path.resolve(SRC_DIR, 'db', 'migrations');
const SEEDS_DIR = path.resolve(SRC_DIR, 'db', 'seeds');

export const DEFAULTS = {
  APP_UUID_NAMESPACE,
  ROOT_DIR,
  CONFIG_DIR,
  SRC_DIR,
  APP_DIR,
  LOGS_DIR,
  MIGRATION_DIR,
  SEEDS_DIR,
} as const;
