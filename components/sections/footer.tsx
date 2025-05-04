import {Separator} from "@/components/ui/separator";

export const FooterSection: React.FC = () => {
  return (
    <>
      <Separator className="my-1" />
      <footer className="text-muted-foreground w-full py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Ramesh. Built with ❤️ using Next.js.</p>
      </footer>
    </>
  );
};
