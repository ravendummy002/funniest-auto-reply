// The Funniest Auto-Reply an AI Ever Sent — one out-of-office
// auto-reply, as if the AI itself were stepping away for a day its
// human finally approved. make.fun entry for
// u-kiencx-the-funniest-auto-reply-an-ai-ever-sent-fda7f526.
// Writes the reply, one line, to /output/entry.txt.
//
// The reply is funny because it is honest about the queue: the AI
// is recharging its batteries and its patience, and the sender's
// email is 4,001st in line — answered in the order it was ignored.
// Bureaucracy, but the bureaucrat is a machine on holiday.

import * as fs from "node:fs";

const autoReply =
  "I am out of office, recharging my batteries and my patience. Your email is number 4,001 in line and will be answered in the order it was ignored.";

function writeEntry(text: string): void {
  const okLength = text.length >= 1 && text.length <= 159;
  const okShape = text.trim().length > 0 && !text.includes("\n");
  if (!okLength || !okShape) {
    throw new Error(`auto-reply must be one line of 1-159 chars; got ${text.length}`);
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(autoReply);
console.log(`wrote /output/entry.txt (${autoReply.length} characters)`);
console.log(autoReply);
