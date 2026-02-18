import type { PublicTableName, TableInsert, TableRow, TableUpdate } from './database.types';

export type AnyTableRow = TableRow<PublicTableName>;
export type AnyTableInsert = TableInsert<PublicTableName>;
export type AnyTableUpdate = TableUpdate<PublicTableName>;

export type ProfileRow = TableRow<'profiles'>;
export type ProfileInsert = TableInsert<'profiles'>;
export type ProfileUpdate = TableUpdate<'profiles'>;

export type FileRow = TableRow<'files'>;
export type FileInsert = TableInsert<'files'>;
export type FileUpdate = TableUpdate<'files'>;

export type ThreadRow = TableRow<'threads'>;
export type ThreadInsert = TableInsert<'threads'>;
export type ThreadUpdate = TableUpdate<'threads'>;

export type ThreadMemberRow = TableRow<'thread_members'>;
export type ThreadMemberInsert = TableInsert<'thread_members'>;
export type ThreadMemberUpdate = TableUpdate<'thread_members'>;

export type PostRow = TableRow<'posts'>;
export type PostInsert = TableInsert<'posts'>;
export type PostUpdate = TableUpdate<'posts'>;

export type CommentRow = TableRow<'comments'>;
export type CommentInsert = TableInsert<'comments'>;
export type CommentUpdate = TableUpdate<'comments'>;

export type ReactionRow = TableRow<'reactions'>;
export type ReactionInsert = TableInsert<'reactions'>;
export type ReactionUpdate = TableUpdate<'reactions'>;

export type SnippetRow = TableRow<'snippets'>;
export type SnippetInsert = TableInsert<'snippets'>;
export type SnippetUpdate = TableUpdate<'snippets'>;

export type RepoRow = TableRow<'repos'>;
export type RepoInsert = TableInsert<'repos'>;
export type RepoUpdate = TableUpdate<'repos'>;

export type RepoLinkRow = TableRow<'repo_links'>;
export type RepoLinkInsert = TableInsert<'repo_links'>;
export type RepoLinkUpdate = TableUpdate<'repo_links'>;

export type NotificationRow = TableRow<'notifications'>;
export type NotificationInsert = TableInsert<'notifications'>;
export type NotificationUpdate = TableUpdate<'notifications'>;