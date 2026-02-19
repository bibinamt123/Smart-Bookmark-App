"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function Dashboard() {
  const [bookmarks, setBookmarks] = useState([])
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")

  useEffect(() => {
    fetchBookmarks()

    // Subscribe to realtime changes
    const channel = supabase
      .channel("bookmarks")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        () => fetchBookmarks()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchBookmarks = async () => {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) return

    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    setBookmarks(data || [])
  }

  const addBookmark = async () => {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) return

    await supabase.from("bookmarks").insert([
      { url, title, user_id: user.id }
    ])

    setUrl("")
    setTitle("")
  }

  const deleteBookmark = async (id) => {
    await supabase.from("bookmarks").delete().eq("id", id)
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    window.location.href = "/" // back to login
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Bookmarks</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={addBookmark}
          className="bg-green-500 text-white px-4"
        >
          Add
        </button>
      </div>

      {bookmarks.map((b) => (
        <div key={b.id} className="flex justify-between border p-2 mb-2">
          <a href={b.url} target="_blank" rel="noreferrer">{b.title}</a>
          <button
            onClick={() => deleteBookmark(b.id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}

      <button
        onClick={signOut}
        className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  )
}
