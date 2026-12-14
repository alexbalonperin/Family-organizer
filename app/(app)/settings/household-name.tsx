"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renameHousehold } from "./actions";
import { toast } from "sonner";

interface Props {
  name: string;
  canEdit: boolean;
}

export function HouseholdName({ name, canEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSave(formData: FormData) {
    startTransition(async () => {
      const result = await renameHousehold(formData);
      if (result?.error) toast.error(result.error);
      else {
        toast.success("Saved");
        setEditing(false);
      }
    });
  }

  if (editing) {
    return (
      <form action={handleSave} className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="household-name">Name</Label>
          <Input
            id="household-name"
            name="name"
            defaultValue={name}
            maxLength={80}
            required
            autoFocus
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit" size="sm" disabled={pending}>
            Save
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setEditing(false)}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="font-medium">{name}</p>
      {canEdit && (
        <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
          Rename
        </Button>
      )}
    </div>
  );
}
