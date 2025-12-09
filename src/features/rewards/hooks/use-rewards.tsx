"use client"

import useSWR from "swr"
import type { Reward, RewardRedemption } from "@/types/database"

// Mock data
const mockRewards: Reward[] = [
  {
    id: "1",
    family_id: "fam1",
    title: "30 Min Screen Time",
    description: "Extra 30 minutes of screen time",
    cost: 50,
    category: "screen_time",
    icon: "🎮",
    available: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    family_id: "fam1",
    title: "Ice Cream Trip",
    description: "Trip to favorite ice cream shop",
    cost: 100,
    category: "treat",
    icon: "🍦",
    available: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    family_id: "fam1",
    title: "Movie Night",
    description: "Choose the family movie",
    cost: 75,
    category: "activity",
    icon: "🎬",
    available: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    family_id: "fam1",
    title: "Stay Up Late",
    description: "30 minutes past bedtime",
    cost: 60,
    category: "privilege",
    icon: "⏰",
    available: true,
    created_at: new Date().toISOString(),
  },
]

const mockRedemptions: RewardRedemption[] = [
  {
    id: "1",
    reward_id: "1",
    member_id: "member1",
    status: "pending",
    redeemed_at: new Date().toISOString(),
    approved_by: null,
    approved_at: null,
  },
]

export function useRewards() {
  const { data: rewards, error, mutate } = useSWR<Reward[]>("/api/rewards", () => Promise.resolve(mockRewards))

  const createReward = async (reward: Partial<Reward>) => {
    const newReward: Reward = {
      ...reward,
      id: Math.random().toString(),
      family_id: "fam1",
      available: true,
      created_at: new Date().toISOString(),
    } as Reward
    await mutate([...(rewards || []), newReward], false)
    return newReward
  }

  const updateReward = async (id: string, updates: Partial<Reward>) => {
    await mutate(
      rewards?.map((r) => (r.id === id ? { ...r, ...updates } : r)),
      false,
    )
  }

  const deleteReward = async (id: string) => {
    await mutate(
      rewards?.filter((r) => r.id !== id),
      false,
    )
  }

  return {
    rewards: rewards || [],
    isLoading: !error && !rewards,
    isError: error,
    createReward,
    updateReward,
    deleteReward,
  }
}

export function useRedemptions() {
  const {
    data: redemptions,
    error,
    mutate,
  } = useSWR<RewardRedemption[]>("/api/redemptions", () => Promise.resolve(mockRedemptions))

  const redeemReward = async (rewardId: string, memberId: string) => {
    const newRedemption: RewardRedemption = {
      id: Math.random().toString(),
      reward_id: rewardId,
      member_id: memberId,
      status: "pending",
      redeemed_at: new Date().toISOString(),
      approved_by: null,
      approved_at: null,
    }
    await mutate([...(redemptions || []), newRedemption], false)
    return newRedemption
  }

  const approveRedemption = async (id: string, approverId: string) => {
    await mutate(
      redemptions?.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "approved" as const,
              approved_by: approverId,
              approved_at: new Date().toISOString(),
            }
          : r,
      ),
      false,
    )
  }

  const denyRedemption = async (id: string, approverId: string) => {
    await mutate(
      redemptions?.map((r) =>
        r.id === id
          ? {
              ...r,
              status: "denied" as const,
              approved_by: approverId,
              approved_at: new Date().toISOString(),
            }
          : r,
      ),
      false,
    )
  }

  return {
    redemptions: redemptions || [],
    isLoading: !error && !redemptions,
    isError: error,
    redeemReward,
    approveRedemption,
    denyRedemption,
  }
}
