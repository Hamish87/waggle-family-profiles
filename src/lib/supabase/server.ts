type MockUser = {
  id: string
  email: string
  user_metadata: {
    name?: string
    avatar_url?: string
  }
}

class MockSupabaseClient {
  auth = {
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
    getSession: async () => {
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
    exchangeCodeForSession: async (code: string) => {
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

export async function createClient() {
  // In v0 preview, use mock client
  // In production, uncomment the code below and install @supabase/ssr
  /*
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {}
        },
      },
    }
  )
  */

  return new MockSupabaseClient()
}
