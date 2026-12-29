"""Builds the content pages (game guides, Dólar Hoy guide, About) and sitemap.xml.
Run from the repo root:  python tools/pages.py
Pages share one template so the header, footer and AdSense code stay identical.
"""
import html
import os

SITE = "https://gerardogrimaldi.com"
CSS_V = "12"
UPDATED = "2026-12-07"

HEAD = """<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <meta name="theme-color" content="#161828" />
  <link rel="canonical" href="{url}" />
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="{url}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{desc}" />
  <meta property="og:image" content="{SITE}/assets/{image}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css?v={CSS_V}" />
  <!-- Google AdSense -->
  <meta name="google-adsense-account" content="ca-pub-9034277405854547" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9034277405854547" crossorigin="anonymous"></script>
</head>
<body>
  <header class="top">
    <a class="brand" href="/" aria-label="Gerardo Grimaldi, home">
      <span class="logo" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="brand-name">Gerardo Grimaldi</span>
    </a>
    <nav class="nav">
      <a href="/#projects">Projects</a>
      <a href="/about/">About</a>
    </nav>
  </header>
"""

FOOT = """
  <footer class="foot">
    <p>© 2026 Gerardo Grimaldi</p>
    <p><a href="/about/">About</a> · <a href="/privacy/">Privacy</a> · <a href="https://github.com/gerardogrimaldi" target="_blank" rel="noopener">GitHub</a></p>
  </footer>
</body>
</html>
"""

GAMES = [
    {
        "slug": "trucksort", "name": "TruckSort", "path": "/TruckSort/", "image": "trucksort.jpg", "genre": "Puzzle",
        "tagline": "A sorting puzzle where every color has to ride a conveyor belt before it lands.",
        "story": [
            "TruckSort was the first game I put on this site, and it started with a simple question: what if a sorting puzzle didn't let you just drop a color where you wanted? What if everything had to go for a ride first?",
            "So there's a loop of conveyor belt, and parked around it are trucks full of scrambled colored blocks. Tap a truck and the color on top pours out of its back as a little stream of cubes. They travel around the belt and hop into the first truck that will take them: an empty one, or one with the same color on top. When a truck ends up holding a single color, it shuts its gate and drives off. Honestly, watching hundreds of tiny cubes find their way home is my favorite part.",
            "The trouble is that the belt has a limit. Send out colors that have nowhere to go and they just keep circling, taking up room, until the whole thing jams. That's where the thinking comes in.",
        ],
        "play": "Tap a truck to send its top color onto the belt, and keep doing it until every truck holds one color. The counter at the top tells you how full the loop is. If it fills up and nothing can land, that level's done and you try again.",
        "tips": [
            "Before you tap, look for a landing spot: an empty truck, or a matching top color.",
            "Getting one truck empty early makes everything after it easier.",
            "Don't dump colors just to make space. They don't disappear, they just take up the belt.",
        ],
        "behind": "Every level has its own track shape, and some belts dive off the edge of the screen and come back on the other side. The tracks are generated from a number, and a little computer player tries each one so I know it can actually be solved.",
    },
    {
        "slug": "memotiles", "name": "MemoTiles", "path": "/MemoTiles/", "image": "memotiles.jpg", "genre": "Memory",
        "tagline": "The memory game you played as a kid, but it keeps changing the rules on you.",
        "story": [
            "You know this one: a grid of tiles face down, two of every picture, flip two at a time and try to remember where everything was. I love it, but after a few rounds it always felt the same. So MemoTiles keeps throwing something new at you every few levels.",
            "First come the lookalikes: emojis that are almost, but not quite, identical, so a quick glance isn't enough anymore. Then tiles that shuffle around when you guess wrong a few times (they glow for a second, if you're paying attention). Then levels where you need three of a kind instead of two, bombs that scramble the board, and eventually a clock. Each twist gets a quick explanation the first time it shows up, so nothing feels unfair.",
        ],
        "play": "Flip two tiles. Same picture, they stay open. Different, they flip back and it's on you to remember them. Clear the board to finish the level. There are 20 levels, and the fewer moves you need, the more stars you get, up to three.",
        "tips": [
            "Some levels show you every tile for a few seconds at the start. Try to memorize one row at a time instead of the whole board.",
            "When you flip a new tile, pause and ask yourself if you've already seen its partner.",
            "On shuffle levels, watch the tiles that glow. Those are the ones that moved.",
        ],
        "behind": "The move target for three stars isn't a guess. For each level, a computer player with perfect memory plays it dozens of times and I use its typical score. So three stars really means you played as well as a machine that never forgets.",
    },
    {
        "slug": "swarmdash", "name": "SwarmDash", "path": "/SwarmDash/", "image": "swarmdash.jpg", "genre": "Action",
        "tagline": "Five minutes, a graveyard full of cute monsters, and weapons that fire on their own.",
        "story": [
            "I wanted an action game you could play with one thumb on the bus. In SwarmDash you don't aim and you don't press buttons. Put your thumb anywhere, a little stick appears under it, and you slide to steer your hero. The weapons take care of themselves. Your only job is to not get eaten.",
            "It all happens in a graveyard at night, and the monsters are more adorable than scary: zombies with their arms out, bats, slimes that split in two when you hit them, ghosts that float right through the crowd, mummies and big brutes. The fences, trees and mausoleums are solid, which is great when they keep a pack of zombies off your back and terrible when you run yourself into a corner.",
            "And every minute a boss shows up. The Pumpkin Brute charges down a red lane. The Necromancer raises zombies out of the graves. The Werewolf crouches and pounces wherever the red circle is. The Zombie King slams the ground, and the Banshee teleports right next to you and screams. Last until the timer hits zero and you win.",
        ],
        "play": "Put your thumb anywhere and slide to move; push further to run faster. On a computer, hold the mouse button or use WASD. Defeated monsters drop gems. Pick them up to level up and choose one of three upgrades: a new weapon, a stronger weapon, or a bonus like more speed or health. When you see red on the ground, get out of it.",
        "tips": [
            "Keep moving in big circles. Standing still is how the swarm surrounds you.",
            "Grab a second weapon early, ideally one that reaches far. The sword only covers close range.",
            "Bosses drop a chest with a free level-up, so it's worth sticking around to beat them.",
        ],
        "behind": "I tuned the difficulty with a bot that plays full runs dodging monsters. It survives roughly half of them, which felt right: tough the first few times, very doable once you get the hang of it.",
    },
    {
        "slug": "popword", "name": "PopWord", "path": "/PopWord/", "image": "popword.jpg", "genre": "Words",
        "tagline": "Hangman without the gallows: guess the word before the balloons pop, in English or Spanish.",
        "story": [
            "Hangman is a great game with a pretty grim picture attached. In PopWord there's no gallows. There's a kid floating under the moon, holding six balloons. Every wrong letter pops one. Guess the word and you keep floating. Lose the last balloon and, well, down they go. (Gently. Mostly.)",
            "It works in English and in Spanish, and I mean really works: you pick the language on the first screen and everything switches, keyboard included. In Spanish there's an Ñ key, and you don't have to worry about accents. Press O and it fills the Ó in CORAZÓN for you.",
        ],
        "play": "Each word comes with a category as a clue, like animals, food, sports or countries. Tap letters to guess. Words start short and get a little longer every three words, and finishing a level brings back all your balloons. If you're stuck, the light bulb at the top reveals a letter. You get a couple per word.",
        "tips": [
            "Start with vowels. E and A work well in English; A, E and O in Spanish.",
            "Read the category before guessing anything. It narrows things down a lot.",
            "Short words are actually the hardest, since there are fewer letters to find. Save your hints for those.",
        ],
        "behind": "There are around 250 words per language. The Spanish ones lean Argentine where words differ (heladera, colectivo, campera), because that's how I talk. A small script checks the lists so every letter has a key and no word shows up twice.",
    },
    {
        "slug": "voidsnack", "name": "VoidSnack", "path": "/VoidSnack/", "image": "voidsnack.jpg", "genre": "3D Action",
        "tagline": "You're a hole in the ground. Eat a cone, then a car, then a whole skyscraper.",
        "story": [
            "This one's silly in the best way: you are a hole. Anything smaller than you that slides over your edge tips in and falls, and every bite makes you a little bigger. You start out swallowing traffic cones and benches. A couple of minutes later you're eating apartment buildings.",
            "There are four worlds to munch through: a toy city, a picnic in the park, a sunny farm and a base on the moon. Each has three levels where you race the clock to eat as much as you can. There's also a race mode where four computer holes compete with you for two minutes, and a hole that's clearly bigger can swallow a smaller one, so it gets chaotic fast.",
        ],
        "play": "Drag anywhere to move (mouse or WASD on a computer). The ring around your hole fills up as you eat. When it's full, you grow to the next size and can take on bigger things. If something is still too big, it leans into the hole and wobbles. That's your cue to keep snacking on smaller stuff.",
        "tips": [
            "Clean up the small things on sidewalks and roads first. They add up fast early on.",
            "Big objects are worth a lot, but only once they fit. Plan a route toward them.",
            "In races, keep away from holes bigger than you and go after the smaller ones.",
        ],
        "behind": "It runs in real 3D right in your browser, with soft shadows and lighting. There are no 3D model files: every car, cow and rocket is built in code out of simple shapes, which is why everything has that chunky toy look.",
    },
    {
        "slug": "terratrail", "name": "TerraTrail", "path": "/TerraTrail/", "image": "terratrail.jpg", "genre": "3D Territory",
        "tagline": "Leave your land, draw a loop, come back home. Everything inside is yours.",
        "story": [
            "TerraTrail is a game about painting the map your color. You start with a tiny patch of land. Step outside it and you leave a trail behind you. Make it back home and everything the loop wraps around becomes yours. The catch: while you're out there, your trail is your weak spot. If anyone runs into it before you get home, you're out.",
            "Each level is a real country, and the map has its shape: you start in Uruguay and work your way through Spain, Germany, France, Italy, Mexico, Argentina, Brazil and Australia, all the way to the United States. Every country is bigger than the last, with more rivals who get bolder about cutting your trail. To win you have to own a set share of the country, starting at 25%.",
        ],
        "play": "Drag anywhere on the screen and your character heads the way your finger moves. On a computer you can point with the mouse or use the arrow keys. The coast works like a wall, so you can run along the shore to grab the edges. Before you start, pick your buddy: a cat, frog, bunny, penguin, donut, rice ball, robot or paint pot. Each one stamps its own pattern on the land it owns, like paw prints, sprinkles or snowflakes.",
        "tips": [
            "Small loops are safe loops. A long trail far from home is an invitation for someone to cut it.",
            "Watch the other players' trails. Crossing one knocks that player out, and their land goes back up for grabs.",
            "Bumping into someone head-on while you're both out of your land knocks you both out. If you're safe at home when it happens, only they're out.",
        ],
        "behind": "It's built with Three.js, so the countries, the characters and the land you claim are real 3D. Every character is made in code from simple shapes, with no model files. The claimed land is rebuilt as a smooth 3D shape every time someone closes a loop. To balance the rivals I let bots play every country by themselves and watched how long they lasted.",
    },
    {
        "slug": "kaboompass", "name": "Kaboom Pass", "path": "/KaboomPass/", "image": "kaboompass.jpg", "genre": "2-Player Party",
        "tagline": "Hide three bombs. Pick a tile. Hope it isn't one of theirs.",
        "story": [
            "Kaboom Pass is a little duel for two people and one phone. The board is a 6 by 4 grid. Before the game starts, each player hides three bombs on it without the other one seeing. From then on it's a guessing game: every round you both choose a tile to step on, and you can never step on your own bombs.",
            "The picks happen in secret and get revealed at the same time. A safe tile is worth a point. Stepping on the other player's bomb blows it up and costs you one of your three lives. If you both choose the same tile, you bump into each other and nobody scores. The game ends when someone runs out of lives or when the only tiles left are bombs, and then the most points wins.",
        ],
        "play": "Pick 2 players to pass one phone around, or play against the machine. When it's the other person's turn, a colored curtain covers the screen and tells you who should take the phone, so nobody sees where the bombs are. Tap a tile to choose it and tap the button to confirm. When you've both picked, put the phone between you and press Reveal.",
        "tips": [
            "Your own bombs block tiles for you, so think about where the other player is likely to step, not just where you want to hide.",
            "Every tile that gets used makes the remaining ones riskier. Points come easy early on and much harder at the end.",
            "If points and lives are tied at the end, whoever blew up later wins.",
        ],
        "behind": "I simulated tens of thousands of games with two computer players to tune it. The first version ended in a draw about a third of the time, so I added the tiebreak, and now draws are rare. The game works in English and in Spanish and follows your phone's language.",
    },
]

PAGE_CSS = """
  <style>
    .article { max-width: 780px; margin: 0 auto; padding: 28px 20px 56px; line-height: 1.7; }
    .article h1 { font-family: Fredoka, system-ui, sans-serif; font-size: clamp(34px, 7vw, 52px); line-height: 1.1; margin: 6px 0 10px; }
    .article h2 { font-family: Fredoka, system-ui, sans-serif; font-size: 24px; margin: 32px 0 8px; }
    .article p, .article li { color: var(--muted); font-size: 17px; }
    .article strong { color: var(--text); }
    .article .lead { font-size: 20px; color: var(--text); }
    .article ol, .article ul { padding-left: 22px; }
    .article li { margin: 6px 0; }
    .article a { color: var(--text); }
    .article a.btn { text-decoration: none; }
    .article a.btn-primary { color: #1b1640; }
    .article .crumbs { font-size: 14px; color: var(--muted); }
    .article .crumbs a { color: var(--muted); }
    .article .shot-wide { display: flex; gap: 20px; align-items: center; margin: 22px 0; }
    .article .shot-wide > div { flex: 1; min-width: 0; }
    .article .shot-wide img { width: 220px; max-width: 42vw; height: auto; aspect-ratio: 1 / 2; object-fit: cover; border-radius: 26px; border: 6px solid #2a2d55; box-shadow: 0 18px 40px rgba(0,0,0,.4); }
    .article .shot-wide .facts { margin: 0; }
    .article .cta { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0 8px; }
    .article .rate { border-left: 4px solid var(--c, #4cc38a); padding: 2px 0 2px 14px; margin: 18px 0; }
    .article .rate h3 { font-family: Fredoka, system-ui, sans-serif; font-size: 20px; margin: 0; color: var(--text); }
    .article .updated { font-size: 14px; color: var(--muted); }
    .article code { font-family: Consolas, ui-monospace, monospace; font-size: .92em; background: #23264a; color: var(--text); padding: 1px 6px; border-radius: 6px; }
    .article pre { background: #1d2040; border: 1px solid #34386a; border-radius: 12px; padding: 14px 16px; overflow-x: auto; line-height: 1.5; }
    .article pre code { background: none; padding: 0; font-size: 14px; }
    .article table { border-collapse: collapse; width: 100%; margin: 14px 0; font-size: 16px; }
    .article th, .article td { text-align: left; padding: 7px 10px; border-bottom: 1px solid #34386a; color: var(--muted); vertical-align: top; }
    .article th { color: var(--text); }
    .article .toc { columns: 2; column-gap: 28px; padding-left: 20px; }
    .article .toc li { margin: 3px 0; break-inside: avoid; }
    .article h2 .anchor { opacity: 0; text-decoration: none; margin-left: 8px; font-size: .7em; }
    .article h2:hover .anchor { opacity: .6; }
    @media (max-width: 600px) { .article .toc { columns: 1; } }
  </style>
"""


def page(path, title, desc, image, body, lang="en"):
    url = SITE + path
    out = HEAD.format(lang=lang, title=html.escape(title), desc=html.escape(desc), url=url, image=image, SITE=SITE, CSS_V=CSS_V)
    out = out.replace("</head>", PAGE_CSS + "</head>")
    out += body + FOOT
    folder = path.strip("/")
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(out)
    return url


def li(items):
    return "".join(f"<li>{html.escape(i)}</li>" for i in items)


urls = []
for g in GAMES:
    others = " · ".join(f'<a href="/games/{o["slug"]}/">{o["name"]}</a>' for o in GAMES if o is not g)
    body = f"""
  <main class="article">
    <p class="crumbs"><a href="/">Home</a> › <a href="/#projects">Games</a> › {g["name"]}</p>
    <h1>{g["name"]}</h1>
    <p class="lead">{html.escape(g["tagline"])}</p>
    <div class="shot-wide">
      <img src="/assets/{g["image"]}" width="600" height="1200" alt="Screenshot of {g["name"]}" loading="lazy" />
      <div>
        <p>Free to play in your browser, on your phone or your computer. No download, no sign-up.</p>
        <div class="cta"><a class="btn btn-primary" href="{g["path"]}">Play {g["name"]}</a></div>
      </div>
    </div>
    {"".join(f"<p>{html.escape(p)}</p>" for p in g["story"])}
    <h2>How it plays</h2>
    <p>{html.escape(g["play"])}</p>
    <h2>A few tips</h2>
    <ul>{li(g["tips"])}</ul>
    <h2>Behind the scenes</h2>
    <p>{html.escape(g["behind"])} If you're curious, all the code is on <a href="https://github.com/gerardogrimaldi/{g["name"]}" target="_blank" rel="noopener">GitHub</a>.</p>
    <h2>Want something else?</h2>
    <p>Try {others}.</p>
  </main>"""
    urls.append(page(f'/games/{g["slug"]}/', f'{g["name"]}: how to play and tips — Gerardo Grimaldi', g["tagline"], g["image"], body))

# ---- Dólar Hoy guide (Spanish) ----
RATES = [
    ("Dólar oficial", "#4cc38a", "Es el que publican los bancos, con el Banco Nación como referencia. Es el punto de partida: muchos de los otros se calculan o se comparan contra este."),
    ("Dólar blue", "#4c8dff", "El de la calle, el de las cuevas y los arbolitos. No pasa por ningún banco, así que su precio sale directo de cuánta gente quiere comprar y vender ese día. Por eso todo el mundo lo mira como un termómetro."),
    ("Dólar MEP (bolsa)", "#b06bff", "El que conseguís comprando un bono en pesos y vendiéndolo en dólares desde tu banco o tu broker. Es legal, queda registrado, y por eso es el favorito de mucha gente para ahorrar."),
    ("Dólar CCL (contado con liquidación)", "#ff8a3d", "Primo hermano del MEP, pero los dólares terminan en una cuenta afuera del país. Lo usan más que nada empresas e inversores."),
    ("Dólar tarjeta", "#ff5d7a", "Lo que realmente te cuesta cada dólar cuando pagás con tarjeta algo del exterior: un viaje, una app, una suscripción. Es el oficial más los impuestos, y suele ser el más caro de todos."),
    ("Dólar cripto", "#ffc93c", "El precio de las monedas digitales que valen un dólar, como USDT, en los exchanges. No cierra nunca, ni de noche ni los domingos, así que a veces se mueve antes que los demás."),
    ("Dólar mayorista", "#2ec4c4", "El que usan los bancos y las empresas grandes entre ellos. Vos y yo no podemos comprar a este precio, pero es la referencia del mercado oficial."),
]
rates_html = "".join(f'<div class="rate" style="--c:{c}"><h3>{n}</h3><p>{html.escape(t)}</p></div>' for n, c, t in RATES)
body = f"""
  <main class="article">
    <p class="crumbs"><a href="/">Inicio</a> › <a href="/DolarHoy/">Dólar Hoy</a> › Guía</p>
    <h1>¿Cuántos dólares hay en Argentina?</h1>
    <p class="lead">Si alguna vez te mareaste con tantos nombres (oficial, blue, MEP, CCL, tarjeta…), esta guía es para vos. Sin vueltas.</p>
    <p class="updated">Actualizado: 5 de diciembre de 2026</p>
    <p>La primera versión de <a href="/DolarHoy/">Dólar Hoy</a> la publiqué en Google Play en 2020, y esta es la cuarta, rehecha desde cero. Los nombres de los dólares se usan todo el tiempo, pero no siempre queda claro qué es cada uno, así que acá va una explicación corta y en criollo.</p>
    <div class="cta"><a class="btn btn-primary" href="/DolarHoy/">Ver cotizaciones de hoy</a></div>
    <h2>Primero: compra y venta</h2>
    <p>Cada dólar tiene dos precios. El de <strong>venta</strong> es lo que pagás vos cuando comprás un dólar. El de <strong>compra</strong> es lo que te dan cuando lo vendés. Siempre te venden más caro de lo que te compran, y esa diferencia es lo que gana quien hace la operación.</p>
    <h2>Los siete dólares, uno por uno</h2>
    {rates_html}
    <h2>¿Y la famosa brecha?</h2>
    <p>Es cuánto más caro está un dólar comparado con el oficial. Si el oficial está a $1.000 y el blue a $1.100, la brecha es del 10 %. Cuando la brecha se agranda, suele ser señal de nervios en el mercado; cuando se achica, de que las cosas están más tranquilas. En la app la vas a ver al lado de cada cotización.</p>
    <h2>La flechita verde o roja</h2>
    <p>Es la variación del día: cuánto subió o bajó el precio de venta comparado con el último día hábil. Verde si subió, roja si bajó. Así de simple.</p>
    <h2>El conversor, en dos segundos</h2>
    <p>Si tenés pesos y querés saber cuántos dólares te alcanzan, tocá <strong>Tengo pesos</strong>: el cálculo usa el precio de venta, que es el que vas a pagar. Si tenés dólares (o euros, reales…) y querés saber cuántos pesos te dan, tocá la otra opción y se usa el precio de compra. Escribí el monto como siempre, 100.000 o 1.500,50, y la app lo entiende.</p>
    <h2>¿De dónde salen los números?</h2>
    <p>Las cotizaciones en vivo vienen de <a href="https://dolarapi.com" target="_blank" rel="noopener">DolarApi.com</a> y el historial de <a href="https://argentinadatos.com" target="_blank" rel="noopener">ArgentinaDatos</a>, dos proyectos abiertos y gratuitos. Un consejo de amigo: tomá los valores como referencia, y antes de operar fijate el precio final en tu banco, broker o casa de cambio.</p>
  </main>"""
urls.append(page("/dolar-hoy/guia/", "Tipos de dólar en Argentina: oficial, blue, MEP, CCL y más — Dólar Hoy", "Guía rápida de los tipos de dólar en Argentina: qué es el oficial, blue, MEP, CCL, tarjeta, cripto y mayorista, qué es la brecha y cómo usar el conversor.", "dolarhoy.jpg", body, lang="es-AR"))

# ---- Dólar Hoy terms (Spanish + English) ----
body = """
  <main class="article">
    <p class="crumbs"><a href="/">Inicio</a> › <a href="/DolarHoy/">Dólar Hoy</a> › Términos y condiciones</p>
    <h1>Términos y condiciones de uso de Dólar Hoy</h1>
    <p class="updated">Última actualización: 7 de diciembre de 2026 · <a href="#en">Read in English</a></p>
    <p class="lead">Dólar Hoy es una app informativa: muestra cotizaciones de referencia del dólar y de otras monedas en Argentina. Usarla, en la web o en Android, implica aceptar estos términos.</p>

    <h2>1. Qué es y qué no es</h2>
    <p>Dólar Hoy solo muestra datos. No compra ni vende monedas, no es una casa de cambio, un banco, un broker ni un intermediario, no recibe dinero ni pide datos bancarios, y no ofrece asesoramiento financiero, legal ni impositivo. Nada de lo que se muestra es una recomendación para comprar, vender o mantener ninguna moneda o activo.</p>

    <h2>2. De dónde salen los datos</h2>
    <p>Las cotizaciones se obtienen de fuentes públicas de terceros: <a href="https://dolarapi.com" target="_blank" rel="noopener">DolarApi.com</a> y <a href="https://argentinadatos.com" target="_blank" rel="noopener">ArgentinaDatos.com</a>. Dólar Hoy no produce esos valores y no controla esas fuentes.</p>

    <h2>3. Valores de referencia, sin garantías</h2>
    <p>Los valores son orientativos y pueden tener demoras, diferencias con los precios reales o errores. La app se ofrece "tal cual", sin garantía de exactitud, integridad, actualización ni disponibilidad permanente. Antes de operar, confirmá el precio final en tu banco, broker o casa de cambio.</p>

    <h2>4. Responsabilidad</h2>
    <p>El uso que hagas de la información es exclusivamente tu responsabilidad. El desarrollador no se responsabiliza por decisiones tomadas en base a los datos mostrados, ni por pérdidas, daños o perjuicios de cualquier tipo, directos o indirectos, que puedan derivarse del uso de la app o de la imposibilidad de usarla.</p>

    <h2>5. Uso legal y cumplimiento de normas</h2>
    <p>Sos el único responsable de usar la información de manera legal y de cumplir con todas las normas que te apliquen, entre ellas las regulaciones cambiarias del Banco Central de la República Argentina (BCRA), las normas impositivas y cualquier otra ley vigente. La cotización del dólar "blue" se muestra únicamente con fines informativos, como referencia del mercado informal: Dólar Hoy no promueve, ofrece ni facilita operaciones en ese mercado ni en ningún otro.</p>
    <p>En la máxima medida permitida por la ley, el desarrollador no asume responsabilidad alguna por cuestiones legales, regulatorias, impositivas o de cualquier otra índole que surjan del uso que hagas de la app o de la información, y no responde por reclamos de terceros derivados de ese uso. Al usar la app aceptás mantener indemne al desarrollador frente a cualquier reclamo, sanción, daño o gasto (incluidos honorarios legales) que resulte de tu uso de la app o del incumplimiento de estos términos o de la ley.</p>

    <h2>6. Publicidad y privacidad</h2>
    <p>La app es gratuita y se sostiene con anuncios de Google (AdSense en la web, AdMob en Android). No hay cuentas ni registros. Cómo se manejan los datos se explica en la <a href="/privacy/#es">política de privacidad</a>.</p>

    <h2>7. Marcas y contenidos de terceros</h2>
    <p>Los nombres de bancos, entidades y fuentes de datos que aparecen pertenecen a sus respectivos dueños y se mencionan solo para identificar el origen de la información.</p>

    <h2>8. Cambios</h2>
    <p>Estos términos pueden actualizarse. La versión vigente es siempre la publicada en esta página, con su fecha. Seguir usando la app después de un cambio implica aceptarlo.</p>

    <h2>9. Ley aplicable</h2>
    <p>Estos términos se rigen por las leyes de la República Argentina. Si alguna cláusula fuera considerada inválida, el resto seguirá vigente.</p>

    <h2>10. Contacto</h2>
    <p>Consultas: <a href="https://github.com/gerardogrimaldi" target="_blank" rel="noopener">github.com/gerardogrimaldi</a>.</p>

    <hr id="en" style="margin:40px 0;border:0;border-top:1px solid var(--line)">
    <h1 style="font-size:32px">Dólar Hoy terms of use (English)</h1>
    <p>Dólar Hoy is an information-only app that displays reference exchange rates for Argentina. By using it you accept these terms.</p>
    <ul>
      <li><strong>Display only.</strong> It does not buy or sell currency, is not an exchange house, bank, broker or intermediary, handles no money or banking details, and gives no financial, legal or tax advice.</li>
      <li><strong>Third-party data.</strong> Rates come from public third-party sources (DolarApi.com and ArgentinaDatos.com), which the developer does not control.</li>
      <li><strong>No warranty.</strong> Values are for reference only and may be delayed or inaccurate. The app is provided "as is", without any warranty of accuracy, completeness or availability. Confirm prices with your bank or broker before any transaction.</li>
      <li><strong>No liability.</strong> How you use the information is solely your responsibility. The developer is not liable for any decision made based on it, or for any direct or indirect loss or damage arising from using, or being unable to use, the app.</li>
      <li><strong>Lawful use.</strong> You alone are responsible for using the information lawfully and for complying with every rule that applies to you, including the Argentine Central Bank (BCRA) exchange regulations and tax laws. The informal ("blue") rate is shown for information only; Dólar Hoy does not promote, offer or facilitate transactions in that or any other market.</li>
      <li><strong>Legal matters and indemnity.</strong> To the maximum extent permitted by law, the developer accepts no responsibility for any legal, regulatory, tax or other matter arising from your use of the app or its information, and is not liable for third-party claims resulting from that use. You agree to hold the developer harmless from any claim, penalty, damage or expense (including legal fees) resulting from your use of the app or your breach of these terms or the law.</li>
      <li><strong>Governing law.</strong> These terms are governed by the laws of Argentina. If any clause is found invalid, the rest remains in effect.</li>
      <li><strong>Ads and privacy.</strong> The app is free and shows Google ads. See the <a href="/privacy/">privacy policy</a>.</li>
      <li><strong>Changes.</strong> These terms may be updated; the version on this page, with its date, is the one in force.</li>
    </ul>
  </main>"""
urls.append(page("/dolar-hoy/terminos/", "Términos y condiciones — Dólar Hoy", "Términos de uso de Dólar Hoy: una app informativa que muestra cotizaciones de referencia del dólar en Argentina, sin asesoramiento financiero ni responsabilidad por el uso de los datos.", "dolarhoy.jpg", body, lang="es-AR"))

# ---- AgentDeck ----
body = """
  <main class="article">
    <p class="crumbs"><a href="/">Home</a> › <a href="/#projects">Projects</a> › AgentDeck</p>
    <h1>AgentDeck</h1>
    <p class="lead">One window for the terminals, AI coding agents and dev servers of every project. A free, open-source app for Windows, with an experimental Linux version, written in Rust.</p>
    <p><img src="/assets/agentdeck.jpg" width="1200" height="582" alt="AgentDeck window with project spaces and pane cards" style="width:100%;height:auto;border-radius:12px;border:2px solid #4a4f7c" loading="lazy" /></p>
    <h2>Why I made it</h2>
    <p>My desktop had turned into a wall of little launcher scripts: one to open a project folder and resume a Claude Code session, another to start a dev server, another for a local model. Each one opened its own console, and I never knew which ones were still running. AgentDeck puts all of that in one place.</p>
    <p class="cta"><a class="btn btn-primary" href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest" target="_blank" rel="noopener">Download for Windows</a> <a class="btn btn-ghost" href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest/download/AgentDeck-linux-x64.tar.gz">Linux (experimental)</a> <a class="btn btn-ghost" href="/agentdeck/manual/">Read the manual</a></p>
    <h2>What it does</h2>
    <ul>
      <li><strong>Spaces</strong>: one per project, holding its shells, agents and servers, each with its own folder, color and environment.</li>
      <li><strong>An inbox for your agents</strong>: every console in one list, the ones waiting for you first, with a spinner on the tab while an agent works and a check when it's done.</li>
      <li><strong>Tasks</strong>: give an agent its own git worktree on its own branch, then merge it, open a PR or throw it away. Two agents never step on each other's files.</li>
      <li><strong>Consoles that stay</strong>: close the window or update the app and your consoles keep running; after a reboot they come back, and Claude Code picks up its conversation.</li>
      <li><strong>Agents driving agents</strong>: one agent can start another, give it a job, wait for it and read the answer.</li>
      <li><strong>Built-in terminals</strong>: every pane runs inside the window, with scrollback, copy and paste, and mouse support.</li>
      <li><strong>Supervision</strong>: start order, dependencies, readiness checks, and automatic restart if something crashes.</li>
      <li><strong>Discovery</strong>: finds the Claude Code and Codex sessions and Ollama models already on your PC and adds them in one click.</li>
      <li><strong>AI-configurable</strong>: a command line with JSON output and an MCP server, so an agent can set up a space for you.</li>
      <li><strong>Themes</strong>: every color, font and spacing is configurable, with built-in themes including an 80s neon one.</li>
      <li><strong>Updates</strong>: a small installer, and on Windows the app updates itself from GitHub releases, checking every download.</li>
    </ul>
    <h2>Get it</h2>
    <p>Download the installer from the <a href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest" target="_blank" rel="noopener">latest release</a>. It installs per user, without administrator rights. The source code, documentation and release notes are on <a href="https://github.com/gerardogrimaldi/AgentDeck" target="_blank" rel="noopener">GitHub</a>.</p>
    <p><strong>Linux (experimental)</strong>, x86-64, Ubuntu 22.04 or newer: download <a href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest/download/AgentDeck-linux-x64.tar.gz">AgentDeck-linux-x64.tar.gz</a>, unpack it and run <code>./install.sh</code>. <a href="/agentdeck/manual/#agentdeck-on-linux">What it needs and what differs from Windows</a>.</p>
    <h2>How to use it</h2>
    <p>Everything is in the <a href="/agentdeck/manual/">AgentDeck manual</a>: spaces and panes, tabs, the consoles, the inbox, tasks, keyboard shortcuts, settings, and the command line. Inside the app, press F1.</p>
  </main>"""
urls.append(page("/agentdeck/", "AgentDeck: one window for terminals, AI agents and dev servers — Gerardo Grimaldi", "AgentDeck is a free, open-source app for Windows (and, experimentally, Linux) that groups terminals, AI coding agents and dev servers into project spaces, configurable visually, from the CLI or by an AI agent.", "agentdeck.jpg", body))

# ---- AgentDeck manual (tools/agentdeck-manual.md = docs/MANUAL.md of the AgentDeck repo) ----
import re

GH_DOCS = "https://github.com/gerardogrimaldi/AgentDeck/blob/main/docs/"


def md_inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", lambda m: "<code>" + m.group(1) + "</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*([^*]+)\*(?!\w)", r"<em>\1</em>", t)

    def link(m):
        text, href = m.group(1), m.group(2)
        if not href.startswith("http"):
            href = GH_DOCS + href
        return f'<a href="{href}" target="_blank" rel="noopener">{text}</a>'
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, t)


def md_html(text):
    out, lines, i = [], text.splitlines(), 0
    list_tag = None

    def close_list():
        nonlocal list_tag
        if list_tag:
            out.append(f"</{list_tag}>")
            list_tag = None
    while i < len(lines):
        line = lines[i].rstrip()
        s = line.strip()
        if not s:
            close_list(); i += 1; continue
        if s.startswith("```"):
            close_list(); code = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code.append(lines[i]); i += 1
            out.append("<pre><code>" + html.escape("\n".join(code)) + "</code></pre>"); i += 1; continue
        if s.startswith("|"):
            close_list(); rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            head, body_rows = rows[0], [r for r in rows[1:] if not all(set(c) <= set("-: ") for c in r)]
            out.append("<table><thead><tr>" + "".join(f"<th>{md_inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                       + "".join("<tr>" + "".join(f"<td>{md_inline(c)}</td>" for c in r) + "</tr>" for r in body_rows) + "</tbody></table>")
            continue
        m_ul = re.match(r"^- (.*)", s)
        m_ol = re.match(r"^\d+\. (.*)", s)
        if m_ul or m_ol:
            tag = "ul" if m_ul else "ol"
            if list_tag != tag:
                close_list(); out.append(f"<{tag}>"); list_tag = tag
            item = (m_ul or m_ol).group(1); i += 1
            while i < len(lines) and lines[i].strip() and lines[i].startswith("  ") and not re.match(r"^\s*(- |\d+\. |\||```)", lines[i]):
                item += " " + lines[i].strip(); i += 1
            out.append(f"<li>{md_inline(item)}</li>"); continue
        close_list(); para = s; i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r"^\s*(- |\d+\. |\||```|#)", lines[i]):
            para += " " + lines[i].strip(); i += 1
        out.append(f"<p>{md_inline(para)}</p>")
    close_list()
    return "\n    ".join(out)


def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


with open(os.path.join("tools", "agentdeck-manual.md"), encoding="utf-8") as f:
    manual = f.read()
parts = re.split(r"(?m)^## ", manual)
intro = re.sub(r"(?m)^# .*$", "", parts[0]).strip()
# inside the app it says "press F1"; on the web, say where to get it
sections = []
for p in parts[1:]:
    title, _, text = p.partition("\n")
    sections.append((title.strip(), text.strip()))
toc = "".join(f'<li><a href="#{slug(t)}">{html.escape(t)}</a></li>' for t, _ in sections)
secs = "".join(f'\n    <h2 id="{slug(t)}">{html.escape(t)}<a class="anchor" href="#{slug(t)}" aria-label="Link to this section">#</a></h2>\n    {md_html(x)}' for t, x in sections)
body = f"""
  <main class="article">
    <p class="crumbs"><a href="/">Home</a> › <a href="/agentdeck/">AgentDeck</a> › Manual</p>
    <h1>AgentDeck manual</h1>
    {md_html(intro)}
    <p class="cta"><a class="btn btn-primary" href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest" target="_blank" rel="noopener">Download for Windows</a> <a class="btn btn-ghost" href="https://github.com/gerardogrimaldi/AgentDeck/releases/latest/download/AgentDeck-linux-x64.tar.gz">Linux (experimental)</a> <a class="btn btn-ghost" href="/agentdeck/">About AgentDeck</a></p>
    <h2>Contents</h2>
    <ul class="toc">{toc}</ul>{secs}
  </main>"""
urls.append(page("/agentdeck/manual/", "AgentDeck manual — spaces, tabs, consoles, inbox, tasks and shortcuts", "How to use AgentDeck: spaces and panes, tabs, the built-in consoles, the inbox, git worktree tasks, keeping consoles running, keyboard shortcuts, settings and the command line.", "agentdeck.jpg", body))

# ---- About ----
games_list = "".join(f'<li><a href="/games/{g["slug"]}/"><strong>{g["name"]}</strong></a>: {html.escape(g["tagline"])}</li>' for g in GAMES)
body = f"""
  <main class="article">
    <p class="crumbs"><a href="/">Home</a> › About</p>
    <h1>Hi, I'm Gerardo.</h1>
    <p class="lead">I'm a software developer from Argentina, and this is where I put the things I make for fun: small games you can play in a couple of minutes, and the odd useful app.</p>
    <p>I like games that feel good to touch. The kind where you tap something and a hundred little cubes go tumbling, or a balloon pops, or a whole building falls into a hole. Everything here runs in your browser, works on your phone, and doesn't ask you to download anything or create an account. You open it and you play.</p>
    <h2>What's here so far</h2>
    <ul>{games_list}
      <li><a href="/DolarHoy/"><strong>Dólar Hoy</strong></a>: every Argentine dollar rate in one place, with a converter and charts. I first released it on Google Play back in 2020, and this is the fourth version, rebuilt from scratch. If the names confuse you, I wrote <a href="/dolar-hoy/guia/">a quick guide in Spanish</a>.</li>
      <li><a href="/agentdeck/"><strong>AgentDeck</strong></a>: a Windows app that keeps the terminals, AI coding agents and dev servers of each project in one window.</li>
    </ul>
    <h2>How I make them</h2>
    <p>Mostly TypeScript and plain web technology. The 2D games draw on a canvas, and VoidSnack and TerraTrail use Three.js to get real 3D in the browser. One thing I enjoy doing: for most games I write a little computer player that plays every level by itself. It's how I check that every level can actually be beaten, and how I decide how many moves or seconds earn you three stars. All the code is public on <a href="https://github.com/gerardogrimaldi" target="_blank" rel="noopener">GitHub</a>, so you can see exactly how everything works.</p>
    <h2>About the ads</h2>
    <p>Some pages show ads from Google. They help keep everything free. I keep them out of the games themselves so they never get in the way while you're playing, and the games don't collect anything about you: your progress stays on your own device. The details are in the <a href="/privacy/">privacy policy</a>.</p>
    <h2>Say hi</h2>
    <p>If you find a bug, have an idea for a game, or just want to say a level was too hard, you can find me on <a href="https://github.com/gerardogrimaldi" target="_blank" rel="noopener">GitHub</a>. I'd love to hear it.</p>
  </main>"""
urls.append(page("/about/", "About — Gerardo Grimaldi", "Gerardo Grimaldi, a software developer from Argentina who builds small, satisfying web games and useful apps.", "trucksort.jpg", body))

# ---- sitemap ----
all_urls = [SITE + "/", *urls, SITE + "/privacy/", *(SITE + g["path"] for g in GAMES), SITE + "/DolarHoy/"]
with open("sitemap.xml", "w", encoding="utf-8", newline="\n") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u in all_urls:
        f.write(f"  <url><loc>{u}</loc><lastmod>{UPDATED}</lastmod></url>\n")
    f.write("</urlset>\n")
print(f"wrote {len(urls)} pages and a sitemap with {len(all_urls)} URLs")
