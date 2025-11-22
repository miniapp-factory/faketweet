"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const sampleTweets = [
  "Just saw a squirrel wearing a tiny hat. #FashionForward",
  "Why do we call it a 'building' when it's already built? 🤔",
  "I tried to take a selfie with my coffee. It didn't like it.",
  "If emojis had feelings, this would be a sad face.",
  "My plant just sent me a text. I think it's a cactus.",
];

export function FakeTweet() {
  const [tweet, setTweet] = useState(
    sampleTweets[Math.floor(Math.random() * sampleTweets.length)]
  );

  const generate = () => {
    setTweet(
      sampleTweets[Math.floor(Math.random() * sampleTweets.length)]
    );
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <div className="p-4 bg-muted rounded-lg shadow-md max-w-md text-center">
        <p className="text-lg font-medium">{tweet}</p>
      </div>
      <Button variant="outline" onClick={generate}>
        Generate another tweet
      </Button>
    </div>
  );
}
