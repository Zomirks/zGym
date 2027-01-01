'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { Power } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
	const router = useRouter();
	const { data: session } = useSession();
	const [isSigningOut, setIsSigningOut] = useState(false);

	const handleSignOut = async () => {
		setIsSigningOut(true);

		try {
			await signOut({
				fetchOptions: {
					onSuccess: () => {
						router.push("/login");
						router.refresh();
					},
				},
			});
		} finally {
			setIsSigningOut(false);
		}
	};

	return (
		<header className="h-11 flex items-center px-4">
			<div className="text-2xl font-semibold">zGym</div>
			<div className="flex flex-1 items-center justify-end gap-4">
				{session && (
					<Button onClick={handleSignOut} disabled={isSigningOut} aria-label="Se déconnecter">
						<Power />
					</Button>
				)}
			</div>
		</header>

	)
}
export default Header