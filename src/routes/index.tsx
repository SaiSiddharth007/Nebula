import { createFileRoute } from "@tanstack/react-router";
import { NebulaApp } from "@/components/nebula/NebulaApp";

export const Route = createFileRoute("/")({
  component: NebulaApp,
});
