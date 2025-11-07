import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="/" aria-label="Back to home">
          <Image
            src="/clarion-housing-brand-logo-colour.svg"
            alt="Clarion Housing Logo"
            width={140}
            height={40}
            className="h-10 w-auto"
          />
        </a>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search..."
              className="pl-9 bg-gray-100/50 cursor-not-allowed"
              disabled
            />
            <div className="absolute inset-0 bg-transparent rounded-md"></div>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="py-4">
                <Tabs defaultValue="links" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="links">Links</TabsTrigger>
                    <TabsTrigger value="resources">Resources</TabsTrigger>
                    <TabsTrigger value="navigation">Navigation</TabsTrigger>
                  </TabsList>
                  <TabsContent value="links">
                    <div className="p-4 text-center text-gray-500">
                      Not available in demo
                    </div>
                  </TabsContent>
                  <TabsContent value="resources">
                    <div className="p-4 text-center text-gray-500">
                      Not available in demo
                    </div>
                  </TabsContent>
                  <TabsContent value="navigation">
                    <div className="p-4 text-center text-gray-500">
                      Not available in demo
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
