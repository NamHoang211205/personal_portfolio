import { Button } from "@/components/Button";

export const NotFound = () => (
  <div className="min-h-[70vh] pt-40 pb-32 container mx-auto px-6 text-center">
    <title>Page not found | Nam Hoang</title>
    <p className="text-primary font-medium">404</p>
    <h1 className="text-4xl md:text-5xl font-bold mt-4">This page doesn't exist.</h1>
    <div className="mt-10"><Button to="/">Back to home</Button></div>
  </div>
);
