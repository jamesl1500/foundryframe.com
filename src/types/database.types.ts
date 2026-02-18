export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      comments: {
        Row: {
          author_id: string | null;
          content: string;
          created_at: string | null;
          id: string;
          parent_id: string | null;
          post_id: string | null;
        };
        Insert: {
          author_id?: string | null;
          content: string;
          created_at?: string | null;
          id?: string;
          parent_id?: string | null;
          post_id?: string | null;
        };
        Update: {
          author_id?: string | null;
          content?: string;
          created_at?: string | null;
          id?: string;
          parent_id?: string | null;
          post_id?: string | null;
        };
      };
      files: {
        Row: {
          created_at: string;
          file_bucket: string | null;
          file_mime: string | null;
          file_name: string | null;
          file_size: string | null;
          file_type: string | null;
          file_url: string | null;
          id: string;
          owner_id: string | null;
          updated_at: string | null;
        };
        Insert: {
          created_at?: string;
          file_bucket?: string | null;
          file_mime?: string | null;
          file_name?: string | null;
          file_size?: string | null;
          file_type?: string | null;
          file_url?: string | null;
          id?: string;
          owner_id?: string | null;
          updated_at?: string | null;
        };
        Update: {
          created_at?: string;
          file_bucket?: string | null;
          file_mime?: string | null;
          file_name?: string | null;
          file_size?: string | null;
          file_type?: string | null;
          file_url?: string | null;
          id?: string;
          owner_id?: string | null;
          updated_at?: string | null;
        };
      };
      notifications: {
        Row: {
          created_at: string | null;
          id: string;
          payload: Json | null;
          read: boolean | null;
          receiver_id: string | null;
          type: string;
          user_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          payload?: Json | null;
          read?: boolean | null;
          receiver_id?: string | null;
          type: string;
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          payload?: Json | null;
          read?: boolean | null;
          receiver_id?: string | null;
          type?: string;
          user_id?: string | null;
        };
      };
      posts: {
        Row: {
          author_id: string | null;
          content: string;
          created_at: string | null;
          id: string;
          is_repo: boolean | null;
          is_snippet: boolean | null;
          thread_id: string | null;
          title: string | null;
          updated_at: string | null;
        };
        Insert: {
          author_id?: string | null;
          content: string;
          created_at?: string | null;
          id?: string;
          is_repo?: boolean | null;
          is_snippet?: boolean | null;
          thread_id?: string | null;
          title?: string | null;
          updated_at?: string | null;
        };
        Update: {
          author_id?: string | null;
          content?: string;
          created_at?: string | null;
          id?: string;
          is_repo?: boolean | null;
          is_snippet?: boolean | null;
          thread_id?: string | null;
          title?: string | null;
          updated_at?: string | null;
        };
      };
      profiles: {
        Row: {
          avatar: string | null;
          bio: string | null;
          created_at: string | null;
          full_name: string | null;
          github_username: string | null;
          id: string;
          onboarded_at: string | null;
          username: string;
          website: string | null;
        };
        Insert: {
          avatar?: string | null;
          bio?: string | null;
          created_at?: string | null;
          full_name?: string | null;
          github_username?: string | null;
          id: string;
          onboarded_at?: string | null;
          username: string;
          website?: string | null;
        };
        Update: {
          avatar?: string | null;
          bio?: string | null;
          created_at?: string | null;
          full_name?: string | null;
          github_username?: string | null;
          id?: string;
          onboarded_at?: string | null;
          username?: string;
          website?: string | null;
        };
      };
      reactions: {
        Row: {
          comment_id: string | null;
          created_at: string | null;
          id: string;
          post_id: string | null;
          type: string | null;
          user_id: string | null;
        };
        Insert: {
          comment_id?: string | null;
          created_at?: string | null;
          id?: string;
          post_id?: string | null;
          type?: string | null;
          user_id?: string | null;
        };
        Update: {
          comment_id?: string | null;
          created_at?: string | null;
          id?: string;
          post_id?: string | null;
          type?: string | null;
          user_id?: string | null;
        };
      };
      repo_links: {
        Row: {
          created_at: string | null;
          id: string;
          post_id: string | null;
          repo_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          post_id?: string | null;
          repo_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          post_id?: string | null;
          repo_id?: string | null;
        };
      };
      repos: {
        Row: {
          created_at: string | null;
          external_id: string;
          full_name: string;
          id: string;
          name: string;
          owner_id: string | null;
          provider: string | null;
          url: string;
        };
        Insert: {
          created_at?: string | null;
          external_id: string;
          full_name: string;
          id?: string;
          name: string;
          owner_id?: string | null;
          provider?: string | null;
          url: string;
        };
        Update: {
          created_at?: string | null;
          external_id?: string;
          full_name?: string;
          id?: string;
          name?: string;
          owner_id?: string | null;
          provider?: string | null;
          url?: string;
        };
      };
      snippets: {
        Row: {
          created_at: string | null;
          file: string | null;
          id: string;
          language: string | null;
          owner_id: string | null;
          post_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          file?: string | null;
          id?: string;
          language?: string | null;
          owner_id?: string | null;
          post_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          file?: string | null;
          id?: string;
          language?: string | null;
          owner_id?: string | null;
          post_id?: string | null;
        };
      };
      thread_members: {
        Row: {
          created_at: string | null;
          id: string;
          role: string | null;
          thread_id: string | null;
          user_id: string | null;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          role?: string | null;
          thread_id?: string | null;
          user_id?: string | null;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          role?: string | null;
          thread_id?: string | null;
          user_id?: string | null;
        };
      };
      threads: {
        Row: {
          avatar: string | null;
          created_at: string | null;
          description: string | null;
          id: string;
          is_private: boolean | null;
          name: string;
          owner_id: string | null;
          slug: string;
        };
        Insert: {
          avatar?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          is_private?: boolean | null;
          name: string;
          owner_id?: string | null;
          slug: string;
        };
        Update: {
          avatar?: string | null;
          created_at?: string | null;
          description?: string | null;
          id?: string;
          is_private?: boolean | null;
          name?: string;
          owner_id?: string | null;
          slug?: string;
        };
      };
    };
    Enums: {
      [_ in never]: never;
    };
  };
};

export type PublicTableName = keyof Database['public']['Tables'];

export type TableRow<TTable extends PublicTableName> =
  Database['public']['Tables'][TTable]['Row'];

export type TableInsert<TTable extends PublicTableName> =
  Database['public']['Tables'][TTable]['Insert'];

export type TableUpdate<TTable extends PublicTableName> =
  Database['public']['Tables'][TTable]['Update'];

export type PublicEnumName = keyof Database['public']['Enums'];

export type PublicEnum<TEnum extends PublicEnumName> =
  Database['public']['Enums'][TEnum];