export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  kai: {
    Tables: {
      articles: {
        Row: {
          slug: string;
          title_en: string;
          title_ar: string;
          description_en: string;
          description_ar: string;
          body_en: string;
          body_ar: string;
          tags: string[];
          published_on: string;
          is_listed: boolean;
          words_en: unknown;
          words_ar: unknown;
        };
        Insert: {
          slug: string;
          title_en: string;
          title_ar: string;
          description_en: string;
          description_ar: string;
          body_en: string;
          body_ar: string;
          tags?: string[];
          published_on: string;
          is_listed?: boolean;
          words_en?: unknown;
          words_ar?: unknown;
        };
        Update: {
          slug?: string;
          title_en?: string;
          title_ar?: string;
          description_en?: string;
          description_ar?: string;
          body_en?: string;
          body_ar?: string;
          tags?: string[];
          published_on?: string;
          is_listed?: boolean;
          words_en?: unknown;
          words_ar?: unknown;
        };
        Relationships: [];
      };
      comments: {
        Row: {
          id: string;
          article: string;
          parent: string | null;
          user_id: string;
          name: string;
          body: string;
          at: string;
        };
        Insert: {
          id?: string;
          article: string;
          parent?: string | null;
          user_id: string;
          name: string;
          body: string;
          at?: string;
        };
        Update: {
          id?: string;
          article?: string;
          parent?: string | null;
          user_id?: string;
          name?: string;
          body?: string;
          at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'comments_article_fkey';
            columns: ['article'];
            isOneToOne: false;
            referencedRelation: 'articles';
            referencedColumns: ['slug'];
          },
          {
            foreignKeyName: 'comments_parent_fkey';
            columns: ['parent'];
            isOneToOne: false;
            referencedRelation: 'comments';
            referencedColumns: ['id'];
          },
        ];
      };
      notes: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          body: string;
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          title?: string;
          body?: string;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          body?: string;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reactions: {
        Row: {
          article: string;
          user_id: string;
          kind: 'clap' | 'heart' | 'idea' | 'mountain';
        };
        Insert: {
          article: string;
          user_id: string;
          kind: 'clap' | 'heart' | 'idea' | 'mountain';
        };
        Update: {
          article?: string;
          user_id?: string;
          kind?: 'clap' | 'heart' | 'idea' | 'mountain';
        };
        Relationships: [
          {
            foreignKeyName: 'reactions_article_fkey';
            columns: ['article'];
            isOneToOne: false;
            referencedRelation: 'articles';
            referencedColumns: ['slug'];
          },
        ];
      };
      subscribers: {
        Row: {
          email: string;
          token: string;
          lang: 'en' | 'ar';
          at: string;
        };
        Insert: {
          email: string;
          token?: string;
          lang?: 'en' | 'ar';
          at?: string;
        };
        Update: {
          email?: string;
          token?: string;
          lang?: 'en' | 'ar';
          at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      comment: {
        Args: { p_article: string; p_name: string; p_body: string; p_parent?: string };
        Returns: string;
      };
      comments_of: {
        Args: { p_article: string };
        Returns: {
          id: string;
          parent: string;
          name: string;
          body: string;
          at: string;
          is_mine: boolean;
        }[];
      };
      find: {
        Args: { p_query: string; p_lang: string };
        Returns: {
          slug: string;
          line: string;
        }[];
      };
      new_note: {
        Args: { p_title: string; p_body: string };
        Returns: string;
      };
      react: {
        Args: { p_article: string; p_kind: string };
        Returns: undefined;
      };
      reactions_of: {
        Args: { p_article: string };
        Returns: {
          kind: string;
          count: number;
          is_mine: boolean;
        }[];
      };
      shared_note: {
        Args: { p_id: string };
        Returns: {
          title: string;
          body: string;
          updated_at: string;
        }[];
      };
      subscribe: {
        Args: { p_email: string; p_lang: string };
        Returns: string;
      };
      uncomment: {
        Args: { p_id: string };
        Returns: undefined;
      };
      unsubscribe: {
        Args: { p_token: string };
        Returns: boolean;
      };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
