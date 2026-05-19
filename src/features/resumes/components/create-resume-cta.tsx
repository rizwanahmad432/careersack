"use client"
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus } from "lucide-react";

export function CreateResumeCTA() {
  return (
    <Button
      size="lg"
      className="gap-2"
      onClick={() => {
        toast.info("Resume creation coming in Phase 3.2 — template picker is next!");
      }}
    >
      <Plus className="w-4 h-4" />
      Create Resume
    </Button>
  );
}
