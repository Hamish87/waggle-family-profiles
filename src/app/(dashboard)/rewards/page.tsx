"use client"

import { useRewards, useRedemptions } from "@/features/rewards/hooks/use-rewards"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Coins, TrendingUp, Gift, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import type { RewardCategory } from "@/types/database"

export default function RewardsPage() {
  const { rewards, createReward } = useRewards()
  const { redemptions, redeemReward } = useRedemptions()
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [newReward, setNewReward] = useState({
    title: "",
    description: "",
    cost: 50,
    category: "treat" as RewardCategory,
    icon: "🎁",
  })

  // Mock member data
  const memberPoints = 450
  const memberStreak = 7

  const handleCreateReward = async () => {
    await createReward(newReward)
    setCreateDialogOpen(false)
    setNewReward({
      title: "",
      description: "",
      cost: 50,
      category: "treat",
      icon: "🎁",
    })
  }

  const handleRedeem = async (rewardId: string, cost: number) => {
    if (memberPoints >= cost) {
      await redeemReward(rewardId, "member1")
      alert("Reward redeemed! Waiting for parent approval.")
    } else {
      alert("Not enough points!")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rewards</h1>
          <p className="text-muted-foreground">Redeem your points for exciting rewards</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Reward
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Reward</DialogTitle>
              <DialogDescription>Add a new reward for family members to redeem</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Reward title"
                  value={newReward.title}
                  onChange={(e) => setNewReward({ ...newReward, title: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Reward description"
                  value={newReward.description}
                  onChange={(e) => setNewReward({ ...newReward, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="cost">Cost (Points)</Label>
                  <Input
                    id="cost"
                    type="number"
                    value={newReward.cost}
                    onChange={(e) => setNewReward({ ...newReward, cost: Number.parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="icon">Icon (Emoji)</Label>
                  <Input
                    id="icon"
                    placeholder="🎁"
                    value={newReward.icon}
                    onChange={(e) => setNewReward({ ...newReward, icon: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={newReward.category}
                  onValueChange={(value) => setNewReward({ ...newReward, category: value as RewardCategory })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="screen_time">Screen Time</SelectItem>
                    <SelectItem value="treat">Treat</SelectItem>
                    <SelectItem value="activity">Activity</SelectItem>
                    <SelectItem value="privilege">Privilege</SelectItem>
                    <SelectItem value="money">Money</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateReward} disabled={!newReward.title}>
                Create Reward
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Points Hero Card */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold">{memberPoints}</h2>
              <p className="text-lg text-muted-foreground">Available Points</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>{memberStreak} day streak</span>
                </div>
              </div>
            </div>
            <Trophy className="h-16 w-16 text-primary opacity-50" />
          </div>
        </CardContent>
      </Card>

      {/* Rewards Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Available Rewards</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rewards.map((reward) => {
            const canAfford = memberPoints >= reward.cost
            return (
              <Card key={reward.id} className={!canAfford ? "opacity-60" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{reward.icon}</span>
                      <div>
                        <CardTitle className="text-lg">{reward.title}</CardTitle>
                        <CardDescription>{reward.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coins className="h-5 w-5 text-primary" />
                      <span className="text-lg font-bold text-primary">{reward.cost}</span>
                    </div>
                    <Button onClick={() => handleRedeem(reward.id, reward.cost)} disabled={!canAfford}>
                      <Gift className="mr-2 h-4 w-4" />
                      Redeem
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Pending Redemptions */}
      {redemptions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
            <CardDescription>Waiting for parent approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {redemptions.map((redemption) => {
                const reward = rewards.find((r) => r.id === redemption.reward_id)
                return (
                  <div key={redemption.id} className="flex items-center justify-between p-3 rounded-xl border">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{reward?.icon}</span>
                      <div>
                        <p className="font-medium">{reward?.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Redeemed {new Date(redemption.redeemed_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">{redemption.status}</Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
