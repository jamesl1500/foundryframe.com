import type { Database, PublicEnumName } from './database.types';

export enum PublicTableEnum {
  comments = 'comments',
  files = 'files',
  notifications = 'notifications',
  posts = 'posts',
  profiles = 'profiles',
  reactions = 'reactions',
  repo_links = 'repo_links',
  repos = 'repos',
  snippets = 'snippets',
  thread_members = 'thread_members',
  threads = 'threads',
}

export type PublicEnums = Database['public']['Enums'];
export type EnumKey = PublicEnumName;

export const DATABASE_ENUMS: PublicEnums = {} as PublicEnums;