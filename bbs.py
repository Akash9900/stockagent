from collections import deque

class BulletinBoard:
    """
    Simulated investor forum where agents post tips after each trading day.
    Each agent can read the last N posts before making decisions.
    """

    def __init__(self, max_posts: int = 20):
        self.posts = deque(maxlen=max_posts)

    def post(self, agent_name: str, personality: str, message: str, day: int):
        self.posts.append({
            "day": day,
            "agent": agent_name,
            "personality": personality,
            "message": message
        })

    def get_recent_posts(self, n: int = 5) -> str:
        """Return the last N posts as a formatted string for agent prompts."""
        recent = list(self.posts)[-n:]
        if not recent:
            return "No posts yet."
        lines = []
        for p in recent:
            lines.append(f"  [Day {p['day']} | {p['agent']} ({p['personality']})]: {p['message']}")
        return "\n".join(lines)

    def clear(self):
        self.posts.clear()
