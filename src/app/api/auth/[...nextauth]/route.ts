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
        phone: { label: 'Phone Number', type: 'text' },
        phoneExt: { label: 'Phone Extension', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const { phone, phoneExt, password } = credentials as {
          phone: string
          phoneExt: string
          password: string
        }
        console.log('login', 'https://hawalina-api.enayakw.com/user/login')
        try {
          const response = await axios.post(
           'https://hawalina-api.enayakw.com/user/login',
            { phone, phoneExt, password },
            {
              headers: {
                'Content-Type': 'application/json',
                'account-id': '2',
                'api-key': process.env.NEXT_API_KEY || ''
              }
            }
          )
          console.log('login result', response)
          const user = response.data
          if (response.status === 200 && user?.data?.token) {
            return user.data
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
