"use client";

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
} from "@/components/ui/field"
import { Authenticated, Unauthenticated } from "convex/react";
import { LayoutDashboard, LogIn } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";

export function IntroCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login or continue to the app
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>

                <Authenticated>
                  <Button render={<a href="/dashboard"/>}>
                    <LayoutDashboard />
                    Continue to app
                  </Button>
                </Authenticated>

                <Unauthenticated>
                  <SignInButton>
                    <Button><LogIn /> Authenticate to use app</Button>
                  </SignInButton>
                </Unauthenticated>
                
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        &copy; <a href="https://tafadzwa-psi.vercel.app/" target="_blank">Tafadzwa Sibanda</a> {new Date().getFullYear()}
      </FieldDescription>
    </div>
  )
}
