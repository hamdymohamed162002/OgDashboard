import { apiConfigs } from '@/configs/apiConfigs'
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import axios from 'axios'

interface User {
  // id: number;
  // name: string;
  // email: string;
  // password: string;
  // role: string;
  // created_at: string;
  // updated_at?: any;
  // iat: number;
  // exp: number;
  // jti: string;
}

const handler = NextAuth({
  session: {
    strategy: 'jwt'
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        Username: { label: 'Phone Number', type: 'text' },

        Password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const { Username, Password } = credentials as {
          Username: string

          Password: string
        }
        console.log('login', 'http://38.242.135.27:3040/api/users/login')
        try {
          const response = await axios.post(
            'http://38.242.135.27:3040/api/users/login',
            { Username, Password },
            {
              headers: {
                'Content-Type': 'application/json',
                'account-id': '2',
                'api-key': process.env.NEXT_API_KEY || ''
              }
            }
          )

          const user = response?.data.Data
           console.log('login result', user)
          if (response.status === 200 && user?.Token) {
            return user
          } else {
            return null
          }
        } catch (error) {
          console.log('login error', error)
          return null
        }
      }
    })
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) token = { ...token, ...(user as unknown as { [key: string]: any }) }

      return token
    },
    session: async ({ session, token }: { session: any, token: any }) => {
      console.log('session')
      session.user = { ...token, permissions: Array.isArray(token.permissions) ? token.permissions : [],
        companyId: token.companyId ?? null, // Provide a default value,
        roles: token.roles ?? []
       }
      return session
    }
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login'
  }
})

export { handler as GET, handler as POST }
