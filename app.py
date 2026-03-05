from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

# ── In-memory state ──
players     = []   # [{ id, name }]
player_id   = 1

scores      = {}   # { name: total_points }

game_session = {   # Current active game
    "active":        False,
    "word":          "",
    "category":      "",
    "impostor_names": [],
    "roles":         []    # [{ player, isImpostor }]
}


# ── HOME ──
@app.route("/")
def home():
    return render_template("index.html")


# ════════════════════════════════════════
#  PLAYERS
# ════════════════════════════════════════

@app.route("/api/players", methods=["GET"])
def get_players():
    return jsonify(players)


@app.route("/api/players", methods=["POST"])
def add_player():
    global player_id
    data = request.get_json()
    name = data.get("name", "").strip()

    if not name:
        return jsonify({"error": "Name required"}), 400

    for p in players:
        if p["name"].lower() == name.lower():
            return jsonify({"error": "Player already exists"}), 400

    new_player = {"id": player_id, "name": name}
    players.append(new_player)
    scores[name] = scores.get(name, 0)   # init score if new
    player_id += 1
    return jsonify(new_player), 201


@app.route("/api/players/<int:pid>", methods=["DELETE"])
def delete_player(pid):
    global players
    players = [p for p in players if p["id"] != pid]
    return jsonify({"message": "Deleted"}), 200


# ════════════════════════════════════════
#  SCORES
# ════════════════════════════════════════

@app.route("/api/scores", methods=["GET"])
def get_scores():
    """Return scores sorted descending."""
    sorted_scores = sorted(
        [{"name": n, "points": p} for n, p in scores.items()],
        key=lambda x: x["points"],
        reverse=True
    )
    return jsonify(sorted_scores)


@app.route("/api/scores/reset", methods=["POST"])
def reset_scores():
    """Reset all scores to 0."""
    for name in scores:
        scores[name] = 0
    return jsonify({"message": "Scores reset"}), 200


# ════════════════════════════════════════
#  GAME SESSION
# ════════════════════════════════════════

@app.route("/api/game/start", methods=["POST"])
def start_game():
    """
    Expects JSON:
    {
      "word": "Lagoon",
      "category": "Nature",
      "impostor_count": 1,
      "random_impostors": false
    }
    Shuffles players, assigns roles, returns role list (without revealing
    who is impostor — client handles the reveal order).
    """
    data           = request.get_json()
    word           = data.get("word", "")
    category       = data.get("category", "")
    impostor_count = int(data.get("impostor_count", 1))
    random_imp     = data.get("random_impostors", False)

    if len(players) < 3:
        return jsonify({"error": "Need at least 3 players"}), 400
    if not word:
        return jsonify({"error": "Word is required"}), 400

    player_names = [p["name"] for p in players]
    random.shuffle(player_names)

    if random_imp:
        impostor_count = random.randint(1, len(player_names) - 1)

    impostor_count = min(impostor_count, len(player_names) - 1)

    roles = []
    for i, name in enumerate(player_names):
        roles.append({
            "player":     name,
            "isImpostor": i < impostor_count
        })

    game_session["active"]         = True
    game_session["word"]           = word
    game_session["category"]       = category
    game_session["impostor_names"] = [r["player"] for r in roles if r["isImpostor"]]
    game_session["roles"]          = roles

    return jsonify({
        "word":     word,
        "category": category,
        "roles":    roles
    }), 200


@app.route("/api/game/award", methods=["POST"])
def award_points():
    """
    Expects JSON: { "winner": "crew" | "impostor" }
    crew     → each crewmate +100 pts
    impostor → each impostor +200 pts
    """
    if not game_session["active"]:
        return jsonify({"error": "No active game"}), 400

    data   = request.get_json()
    winner = data.get("winner", "")

    if winner == "impostor":
        for r in game_session["roles"]:
            if r["isImpostor"]:
                name = r["player"]
                scores[name] = scores.get(name, 0) + 200
    elif winner == "crew":
        for r in game_session["roles"]:
            if not r["isImpostor"]:
                name = r["player"]
                scores[name] = scores.get(name, 0) + 100
    else:
        return jsonify({"error": "winner must be 'crew' or 'impostor'"}), 400

    game_session["active"] = False

    sorted_scores = sorted(
        [{"name": n, "points": p} for n, p in scores.items()],
        key=lambda x: x["points"],
        reverse=True
    )
    return jsonify({
        "message": "Points awarded",
        "scores":  sorted_scores
    }), 200


@app.route("/api/game/session", methods=["GET"])
def get_session():
    """Return current game session info (for debugging or reconnects)."""
    return jsonify(game_session)


if __name__ == "__main__":
    app.run(debug=True)