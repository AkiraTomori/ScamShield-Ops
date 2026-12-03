"use client";

import { useState } from "react";
import { Button } from "../../components/Button";
import { LogoutIcon } from "../../components/Icon";
import { toast } from "../../components/Toaster";
import { vi } from "../../copy/vi";
import { submitLogout } from "./submit-session";

export function LogoutButton() {
  const [state, setState] = useState<"idle" | "sending">("idle");

  async function signOut() {
    setState("sending");
    if (await submitLogout()) {
      // A full load on purpose: it drops pages the client router cached while signed in.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/ops/dang-nhap");
      return;
    }
    // Said as a pop-up that closes by itself; the button is ready for another try.
    setState("idle");
    toast(vi.ops.logoutFailed, "error");
  }

  return (
    <Button
      variant="quiet"
      loading={state === "sending"}
      loadingLabel={vi.ops.loggingOut}
      onClick={() => void signOut()}
    >
      <LogoutIcon />
      {vi.ops.logout}
    </Button>
  );
}
