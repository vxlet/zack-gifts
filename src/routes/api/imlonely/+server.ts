import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const POST: RequestHandler = async () => {
	const discordWebhookUrl =
		"https://discord.com/api/webhooks/1584113265406115881/XVfZ0Tg7th0jIoT7QlIDbvHYOIoZj79LMD38kDf5z-JNLZfCf35sSCQ7J5BiL8ZQy91S";
	const response = await fetch(discordWebhookUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			content: "<@1573012274728271944> ZACK IS LONELY!!!!!",
			username: "zack.gifts",
		}),
	});

	if (!response.ok) {
		return json({ success: false, error: "Discord notification failed" }, { status: 502 });
	}

	return json({ success: true });
};
