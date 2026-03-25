export type SafetyLevel = "safe" | "moderate" | "dangerous";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          email: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          email?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          email?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: number;
          name: string;
          slug: string;
          icon: string;
          color: string;
        };
        Insert: {
          id?: number;
          name: string;
          slug: string;
          icon: string;
          color: string;
        };
        Update: {
          id?: number;
          name?: string;
          slug?: string;
          icon?: string;
          color?: string;
        };
        Relationships: [];
      };
      places: {
        Row: {
          id: number;
          google_place_id: string | null;
          name: string;
          description: string | null;
          address: string;
          latitude: number;
          longitude: number;
          category_id: number | null;
          phone: string | null;
          website: string | null;
          photo_reference: string | null;
          avg_rating: number;
          reviews_count: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          google_place_id?: string | null;
          name: string;
          description?: string | null;
          address: string;
          latitude: number;
          longitude: number;
          category_id?: number | null;
          phone?: string | null;
          website?: string | null;
          photo_reference?: string | null;
          avg_rating?: number;
          reviews_count?: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          google_place_id?: string | null;
          name?: string;
          description?: string | null;
          address?: string;
          latitude?: number;
          longitude?: number;
          category_id?: number | null;
          phone?: string | null;
          website?: string | null;
          photo_reference?: string | null;
          avg_rating?: number;
          reviews_count?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "places_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      reviews: {
        Row: {
          id: number;
          user_id: string;
          place_id: number;
          rating: number;
          body: string | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          user_id: string;
          place_id: number;
          rating: number;
          body?: string | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          user_id?: string;
          place_id?: number;
          rating?: number;
          body?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "reviews_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          },
        ];
      };
      safety_zones: {
        Row: {
          id: number;
          name: string;
          level: SafetyLevel;
          coordinates: Coordinates[];
          description: string | null;
        };
        Insert: {
          id?: number;
          name: string;
          level: SafetyLevel;
          coordinates: Coordinates[];
          description?: string | null;
        };
        Update: {
          id?: number;
          name?: string;
          level?: SafetyLevel;
          coordinates?: Coordinates[];
          description?: string | null;
        };
        Relationships: [];
      };
      favorites: {
        Row: {
          id: number;
          user_id: string;
          place_id: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          user_id: string;
          place_id: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          user_id?: string;
          place_id?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "favorites_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "favorites_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      safety_level: SafetyLevel;
    };
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Place = Database["public"]["Tables"]["places"]["Row"];
export type Review = Database["public"]["Tables"]["reviews"]["Row"];
export type SafetyZone = Database["public"]["Tables"]["safety_zones"]["Row"];
export type Favorite = Database["public"]["Tables"]["favorites"]["Row"];

export interface PlaceWithCategory extends Place {
  categories: Category | null;
}

export interface ReviewWithProfile extends Review {
  profiles: Profile | null;
}

export interface PlaceDetail extends PlaceWithCategory {
  reviews: ReviewWithProfile[];
  is_favorited?: boolean;
}
