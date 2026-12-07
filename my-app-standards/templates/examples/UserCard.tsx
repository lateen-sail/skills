"use client";

import { Button } from "@/components/my/action/Button";

type UserCardProps = {
  userId: string;
  name: string;
  onSelect: (userId: string) => void;
};

export function UserCard({ userId, name, onSelect }: UserCardProps) {
  function handleSelect() {
    onSelect(userId);
  }

  return (
    <article>
      <h2>{name}</h2>
      <Button onClick={handleSelect}>{name}を選ぶ</Button>
    </article>
  );
}
