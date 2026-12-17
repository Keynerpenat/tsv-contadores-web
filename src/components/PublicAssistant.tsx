"use client";
import {usePathname} from "next/navigation";
import {AssistantWidget} from "./AssistantWidget";
export function PublicAssistant(){const p=usePathname();return /^\/(admin|portal|acceso)(\/|$)/.test(p)?null:<AssistantWidget/>;}
