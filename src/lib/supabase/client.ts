// This mock client simulates Supabase auth for development/preview purposes

type MockUser = {
  id: string
  email: string
  user_metadata: {
    name?: string
    avatar_url?: string
  }
}

type MockSession = {
  user: MockUser
  access_token: string
}

class MockSupabaseClient {
  auth = {
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      // Mock authentication - always succeeds in preview
      return {
        data: {
          user: {
            id: "mock-user-id",
            email,
            user_metadata: {
              name: "Demo Parent",
              avatar_url: "/parent-avatar.jpg",
            },
          },
          session: {
            access_token: "mock-token",
          },
        },
        error: null,
      }
    },
    signUp: async ({ email, password }: { email: string; password: string }) => {
      // Mock signup - always succeeds in preview
      return {
        data: {
          user: {
            id: "mock-user-id",
            email,
            user_metadata: {
              name: "Demo Parent",
              avatar_url: "/parent-avatar.jpg",
            },
          },
          session: null, // Email confirmation required
        },
        error: null,
      }
    },
    signOut: async () => {
      return { error: null }
    },
    getSession: async () => {
      // Return mock session for preview
      return {
        data: {
          session: {
            user: {
              id: "mock-user-id",
              email: "demo@waggle.app",
              user_metadata: {
                name: "Demo Parent",
                avatar_url: "/parent-avatar.jpg",
              },
            },
            access_token: "mock-token",
          },
        },
        error: null,
      }
    },
    getUser: async () => {
      return {
        data: {
          user: {
            id: "mock-user-id",
            email: "demo@waggle.app",
            user_metadata: {
              name: "Demo Parent",
              avatar_url: "/parent-avatar.jpg",
            },
          },
        },
        error: null,
      }
    },
  }

  from(table: string) {
    return {
      select: () => ({
        eq: () => ({
          data: [],
          error: null,
        }),
      }),
      insert: () => ({
        data: null,
        error: null,
      }),
      update: () => ({
        eq: () => ({
          data: null,
          error: null,
        }),
      }),
      delete: () => ({
        eq: () => ({
          data: null,
          error: null,
        }),
      }),
    }
  }
}

let supabaseInstance: MockSupabaseClient | null = null

export function createClient() {
  if (supabaseInstance) {
    return supabaseInstance
  }

  // In v0 preview, use mock client
  // In production, uncomment the line below and install @supabase/ssr
  // supabaseInstance = createBrowserClient(
  //   process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  // )

  supabaseInstance = new MockSupabaseClient()
  return supabaseInstance
}
