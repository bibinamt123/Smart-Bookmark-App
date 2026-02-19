"use client"
import { supabase } from "@/lib/supabaseClient"

export default function Home() {
  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard"
      }
    })
  }

  return (
    <div style={{
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center"
    }}>
      <button onClick={signInWithGoogle}>
        Sign in with Google 🚀
      </button>
    </div>
  )
}
