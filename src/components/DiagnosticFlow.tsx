"use client";
import { useState } from "react";
import { FiscalHealthDiagnostic } from "./FiscalHealthDiagnostic";
import { ContactForm } from "./ContactForm";
export function DiagnosticFlow() {
  const [message,setMessage] = useState("");
  return <><FiscalHealthDiagnostic onSelectResult={setMessage}/><ContactForm prefilledMessage={message}/></>;
}
