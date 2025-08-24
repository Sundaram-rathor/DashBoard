"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Building, Globe, Key, Mail, Save, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

const organizationSchema = z.object({
  name: z.string().min(2, "Organization name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  website: z.string().url("Invalid website URL").optional().or(z.literal("")),
  description: z.string().max(500, "Description must be less than 500 characters").optional(),
})

const preferencesSchema = z.object({
  currency: z.string(),
  timezone: z.string(),
  dateFormat: z.string(),
  language: z.string(),
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  marketingEmails: z.boolean(),
})

type OrganizationFormData = z.infer<typeof organizationSchema>
type PreferencesFormData = z.infer<typeof preferencesSchema>

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("organization")
  const { toast } = useToast()

  const organizationForm = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "Acme Corporation",
      email: "admin@acme.com",
      phone: "+1 (555) 123-4567",
      address: "123 Business St, Suite 100, New York, NY 10001",
      website: "https://acme.com",
      description: "Leading provider of innovative business solutions",
    },
  })

  const preferencesForm = useForm<PreferencesFormData>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      currency: "USD",
      timezone: "America/New_York",
      dateFormat: "MM/DD/YYYY",
      language: "en",
      emailNotifications: true,
      pushNotifications: true,
      marketingEmails: false,
    },
  })

  const onOrganizationSubmit = (data: OrganizationFormData) => {
    console.log("Organization data:", data)
    toast({
      title: "Settings updated",
      description: "Organization settings have been saved successfully.",
    })
  }

  const onPreferencesSubmit = (data: PreferencesFormData) => {
    console.log("Preferences data:", data)
    toast({
      title: "Preferences updated",
      description: "Your preferences have been saved successfully.",
    })
  }

  const apiKeys = [
    { name: "Production API Key", key: "pk_live_51H...", created: "2024-01-15", lastUsed: "2024-03-10" },
    { name: "Development API Key", key: "pk_test_51H...", created: "2024-02-01", lastUsed: "2024-03-12" },
    { name: "Webhook Secret", key: "whsec_1234...", created: "2024-01-20", lastUsed: "2024-03-11" },
  ]

  const tabs = [
    { id: "organization", label: "Organization", icon: Building },
    { id: "preferences", label: "Preferences", icon: Globe },
    { id: "api", label: "API Keys", icon: Key },
    { id: "email", label: "Email Templates", icon: Mail },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your organization settings and preferences.</p>
      </div>

      <div className="flex space-x-8">
        {/* Sidebar Navigation */}
        <div className="w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "organization" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Organization Profile</CardTitle>
                  <CardDescription>Update your organization information and contact details.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={organizationForm.handleSubmit(onOrganizationSubmit)} className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Organization Name</Label>
                        <Input id="name" {...organizationForm.register("name")} />
                        {organizationForm.formState.errors.name && (
                          <p className="text-sm text-destructive">{organizationForm.formState.errors.name.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" {...organizationForm.register("email")} />
                        {organizationForm.formState.errors.email && (
                          <p className="text-sm text-destructive">{organizationForm.formState.errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" {...organizationForm.register("phone")} />
                        {organizationForm.formState.errors.phone && (
                          <p className="text-sm text-destructive">{organizationForm.formState.errors.phone.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" {...organizationForm.register("website")} />
                        {organizationForm.formState.errors.website && (
                          <p className="text-sm text-destructive">
                            {organizationForm.formState.errors.website.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Textarea id="address" {...organizationForm.register("address")} />
                      {organizationForm.formState.errors.address && (
                        <p className="text-sm text-destructive">{organizationForm.formState.errors.address.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" {...organizationForm.register("description")} />
                      {organizationForm.formState.errors.description && (
                        <p className="text-sm text-destructive">
                          {organizationForm.formState.errors.description.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" className="w-full md:w-auto">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "preferences" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>Customize your application preferences and notification settings.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={preferencesForm.handleSubmit(onPreferencesSubmit)} className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Select defaultValue="USD">
                          <SelectTrigger>
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD - US Dollar</SelectItem>
                            <SelectItem value="EUR">EUR - Euro</SelectItem>
                            <SelectItem value="GBP">GBP - British Pound</SelectItem>
                            <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select defaultValue="America/New_York">
                          <SelectTrigger>
                            <SelectValue placeholder="Select timezone" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="America/New_York">Eastern Time</SelectItem>
                            <SelectItem value="America/Chicago">Central Time</SelectItem>
                            <SelectItem value="America/Denver">Mountain Time</SelectItem>
                            <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                            <SelectItem value="Europe/London">London</SelectItem>
                            <SelectItem value="Europe/Paris">Paris</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="dateFormat">Date Format</Label>
                        <Select defaultValue="MM/DD/YYYY">
                          <SelectTrigger>
                            <SelectValue placeholder="Select date format" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                            <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                            <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Select defaultValue="en">
                          <SelectTrigger>
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Spanish</SelectItem>
                            <SelectItem value="fr">French</SelectItem>
                            <SelectItem value="de">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Push Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Marketing Emails</Label>
                            <p className="text-sm text-muted-foreground">Receive marketing and promotional emails</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full md:w-auto">
                      <Save className="mr-2 h-4 w-4" />
                      Save Preferences
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "api" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card className="rounded-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>API Keys</CardTitle>
                      <CardDescription>Manage your API keys and webhook secrets.</CardDescription>
                    </div>
                    <Button>Generate New Key</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {apiKeys.map((key, index) => (
                      <motion.div
                        key={key.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="space-y-1">
                          <div className="font-medium">{key.name}</div>
                          <div className="text-sm text-muted-foreground font-mono">{key.key}</div>
                          <div className="text-xs text-muted-foreground">
                            Created: {key.created} • Last used: {key.lastUsed}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(key.key)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            Regenerate
                          </Button>
                          <Button variant="destructive" size="sm">
                            Delete
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "email" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Email Templates</CardTitle>
                  <CardDescription>Customize your automated email templates.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Welcome Email", description: "Sent to new customers", status: "active" },
                      { name: "Order Confirmation", description: "Sent after successful purchase", status: "active" },
                      { name: "Password Reset", description: "Sent for password reset requests", status: "active" },
                      { name: "Invoice", description: "Sent with order invoices", status: "draft" },
                      { name: "Shipping Notification", description: "Sent when order ships", status: "active" },
                    ].map((template, index) => (
                      <motion.div
                        key={template.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="font-medium">{template.name}</div>
                          <div className="text-sm text-muted-foreground">{template.description}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={template.status === "active" ? "default" : "secondary"}>
                            {template.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Preview
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
