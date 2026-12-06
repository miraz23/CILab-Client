"use client";

import { useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import {
    ShareApiError,
    contributorPath,
    createShareToken,
} from "@/lib/api/contributors";

/** Copies the public profile link and opens the profile page. */
export default function ShareProfile() {
    const [busy, setBusy] = useState(false);

    const handleShare = async () => {
        setBusy(true);
        let profileWindow: Window | null = null;

        try {
            profileWindow = window.open("", "_blank");
            if (profileWindow) profileWindow.opener = null;

            const token = await createShareToken();
            if (!token) throw new ShareApiError("Could not create the share link.");

            const url = new URL(contributorPath(token), window.location.origin).toString();
            if (profileWindow) {
                profileWindow.location.replace(url);
            } else {
                toast.info("Your browser blocked a new tab; opening the profile in this tab.");
                window.location.assign(url);
            }
        } catch (error) {
            profileWindow?.close();
            toast.error(error instanceof ShareApiError ? error.message : "Could not open the profile link.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={handleShare}
            disabled={busy}
            aria-label="Open public profile"
            title="Open public profile"
            className="shrink-0 text-[#716F49] hover:bg-[#716F49]/10 hover:text-[#625F3F]"
        >
            {busy ? (
                <Loader2 className="size-4 animate-spin" />
            ) : (
                <ExternalLink className="size-4" />
            )}
        </Button>
    );
}
