# Projekt Ole - Ausstellungs-Website

## 🚀 Schnellstart

1. **Installieren:**
   ```bash
   npm install
   ```

2. **Starten (Entwicklung):**
   ```bash
   npm start
   ```
   Die Website ist unter `http://localhost:8080` erreichbar.

3. **Bauen (Veröffentlichung):**
   ```bash
   npm run build
   ```
   Die fertige Website befindet sich im Ordner `_site/`. -> Das ist, was ich brauche. Kommt am besten einfach vorbei und wir schauen uns alles nochmal an.

---

## 📝 Neue Inhalte hinzufügen

### 1. Bilder hinzufügen

Bilder werden in Kategorien organisiert. Ein neues Bld könnt ihr einfach hinzufügen:

1. **Bilddatei ablegen:**
   Kopiert das Bild in den `full`-Ordner (die solltet ihr noch sinnvoller benennen) der entsprechenden Kategorie:
   `src/images/category-a/full/mein-bild.jpg`

   > **Hinweis:** Thumbnails werden automatisch generiert.

2. **Beschreibungsdatei erstellen:**
   Erstellt eine Textdatei mit der Endung `.md` im Kategorie-Ordner:
   `src/images/category-a/mein-bild.md`

3. **Inhalt der Beschreibungsdatei:**
   Kopiert diesen Block in die `.md` Datei und passt die Daten an:

   ```yaml
   ---
   title: "Titel des Werkes"
   artist: "Name des Künstlers"
   year: "2024"
   medium: "Fotografie"
   dimensions: "30 × 40 cm"
   description: "Eine kurze Beschreibung des Werkes."
   category: "category-a"
   tags: ["Tag1", "Tag2", "Natur"]
   imagePath: "/images/category-a/full/mein-bild.jpg"
   layout: image.njk
   audioPath: "/audio/category-a/mein-audio.mp3"
   ---
   ```

   **Wichtig:**
   *   `category` muss genau mit dem Ordnernamen übereinstimmen.
   *   `imagePath` muss auf die Datei im `full`-Ordner zeigen.


### 1c. Mehrere Bilder pro Seite

Ihr könnt jetzt mehrere Bilder in einer Galerie-Ansicht auf einer Seite anzeigen:

1. **Beschreibungsdatei erstellen:**
   Erstellt wie gewohnt eine `.md` Datei, aber verwendet statt `imagePath` ein `images` Array:

   ```yaml
   ---
   title: "Titel der Bilderserie"
   artist: "Name des Künstlers"
   year: "2024"
   medium: "Fotografie"
   description: "Eine Beschreibung der Serie."
   category: "category-a"
   tags: ["Serie", "Tag2"]
   layout: image.njk
   audioPath: "/audio/category-a/mein-audio.mp3"
   images:
     - path: "/images/category-a/full/bild1.jpg"
       caption: "Beschreibung Bild 1"
     - path: "/images/category-a/full/bild2.jpg"
       caption: "Beschreibung Bild 2"
     - path: "/images/category-a/full/bild3.jpg"
       caption: "Beschreibung Bild 3"
   ---
   ```

   **Hinweis:** Die `caption` ist optional. Wenn ihr sie weglasst, wird nur das Bild ohne Text angezeigt.

### 2. Kategorien bearbeiten

Die Namen und Beschreibungen der Kategorien findet ihr in dieser Datei:
`src/_data/site.yaml`

Ihr könnt dort Namen ändern oder neue Kategorien hinzufügen.

**Audio für Kategorien hinzufügen:**

Ihr könnt jetzt auch Audio zu ganzen Kategorien hinzufügen, das auf der Kategorieseite abgespielt wird:

1. **Audiodatei ablegen:**
   `src/audio/category-a/kategorie-audio.mp3`

2. **In `site.yaml` hinzufügen:**
   ```yaml
   categories:
     - slug: "category-a"
       name: "Kategorie A"
       description: "Beschreibung..."
       audioPath: "/audio/category-a/kategorie-audio.mp3"
   ```

### 3. Allgemeine Texte ändern

Titel der Website, Einleitungstexte und das Impressum können hier bearbeitet werden:
`src/_data/site.yaml`
