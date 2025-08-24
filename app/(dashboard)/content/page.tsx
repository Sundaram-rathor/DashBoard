"use client"

import { useEffect, useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Plus, Eye, Edit, Trash2 } from "lucide-react"

import { DataTable } from "@/components/shared/DataTable"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { apiClient, type Post } from "@/lib/apiClient"

export default function ContentPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await apiClient.get<{ posts: Post[] }>("/posts?limit=50")
        setPosts(response.posts)
      } catch (error) {
        console.error("Failed to fetch posts:", error)
      } finally {
        setLoading(false)
      }
    }

    if (posts.length === 0) {
      fetchPosts()
    }
  }, [posts.length])

  const columns: ColumnDef<Post>[] = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "title",
        header: "Title",
        cell: ({ row }) => {
          const post = row.original
          return (
            <div className="max-w-[300px]">
              <div className="font-medium truncate">{post.title}</div>
              <div className="text-sm text-muted-foreground truncate">{post.body}</div>
            </div>
          )
        },
      },
      {
        accessorKey: "tags",
        header: "Tags",
        cell: ({ row }) => {
          const tags = row.getValue("tags") as string[]
          return (
            <div className="flex flex-wrap gap-1">
              {tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{tags.length - 3}
                </Badge>
              )}
            </div>
          )
        },
      },
      {
        accessorKey: "reactions",
        header: "Engagement",
        cell: ({ row }) => {
          const reactions = row.getValue("reactions") as Post["reactions"]
          return (
            <div className="space-y-1">
              <div className="text-sm">👍 {reactions.likes}</div>
              <div className="text-sm">👎 {reactions.dislikes}</div>
            </div>
          )
        },
      },
      {
        accessorKey: "views",
        header: "Views",
        cell: ({ row }) => {
          const views = row.getValue("views") as number
          return <div className="font-medium">{views.toLocaleString()}</div>
        },
      },
      {
        accessorKey: "userId",
        header: "Author",
        cell: ({ row }) => {
          const userId = row.getValue("userId") as number
          return <div className="text-sm">User {userId}</div>
        },
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const views = row.original.views
          const status = views > 1000 ? "published" : views > 100 ? "draft" : "pending"
          return (
            <Badge variant={status === "published" ? "default" : status === "draft" ? "secondary" : "outline"}>
              {status}
            </Badge>
          )
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const post = row.original

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(post.id.toString())}>
                  Copy post ID
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" />
                  View post
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit post
                </DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [],
  )

  const bulkActions = [
    {
      label: "Publish Selected",
      action: (selectedRows: Post[]) => {
        console.log("Publishing:", selectedRows)
      },
    },
    {
      label: "Archive Selected",
      action: (selectedRows: Post[]) => {
        console.log("Archiving:", selectedRows)
      },
    },
    {
      label: "Delete Selected",
      action: (selectedRows: Post[]) => {
        console.log("Deleting:", selectedRows)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
          <p className="text-muted-foreground">Create, edit, and manage your content and announcements.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={posts}
        loading={loading}
        title="Content Library"
        description="Manage all your posts, announcements, and content with advanced editing capabilities."
        searchKey="title"
        bulkActions={bulkActions}
      />
    </div>
  )
}
