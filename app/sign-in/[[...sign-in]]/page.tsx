
import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b12] p-4">
      <Suspense>
        <SignIn
          withSignUp={false}
          fallbackRedirectUrl="/admin"
          appearance={{
            elements: {
              footerAction: {
                display: "none",
              },
            },
          }}
        />
      </Suspense>
    </main>
  );
}
