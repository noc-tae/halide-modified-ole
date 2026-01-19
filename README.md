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
   ---
   ```

   **Wichtig:**
   *   `category` muss genau mit dem Ordnernamen übereinstimmen.
   *   `imagePath` muss auf die Datei im `full`-Ordner zeigen.

### 2. Kategorien bearbeiten

Die Namen und Beschreibungen der Kategorien findet ihr in dieser Datei:
`src/_data/categories.json`

Ihr könnr dort Namen ändern oder neue Kategorien hinzufügen.

### 3. Allgemeine Texte ändern

Titel der Website, Einleitungstexte und das Impressum können hier bearbeitet werden:
`src/_data/site.yaml`
