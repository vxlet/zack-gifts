export function getNextHoliday(month: number, day: number): string {
	const today = new Date();
	let holiday = new Date(today.getFullYear(), month - 1, day);

	if (today > holiday) {
		holiday = new Date(today.getFullYear() + 1, month - 1, day);
	}

	let remainingDays = Math.ceil((holiday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

	const months = Math.floor(remainingDays / 30);
	remainingDays %= 30;

	const weeks = Math.floor(remainingDays / 7);
	const days = remainingDays % 7;

	const parts: string[] = [];

	if (months > 0) parts.push(`${months} month${months > 1 ? "s" : ""}`);
	if (weeks > 0) {
		if (days > 0 && months > 0) parts.push(", ");
		if (days === 0 && months > 0) parts.push(" and ");
		parts.push(`${weeks} week${weeks > 1 ? "s" : ""}`);
	}
	if (days > 0) {
		if (months > 0 && weeks > 0) {
			parts.push(", ");
		}
		if (months > 0 || weeks > 0) {
			parts.push(" and ");
		}
		parts.push(`${days} day${days > 1 ? "s" : ""}`);
	}

	return parts.join("");
}
