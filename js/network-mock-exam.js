export const networkMockExam = {
  id: "network-mock-exam-v1",
  title: "Probeklausur: Netzwerktechnik & OSI",
  tasks: [
    {
      id: "mock-ethernet-ip",
      title: "Aufgabe 1 – Ethernet und Internetprotokoll",
      points: 5,
      instruction: "Vervollständige die Tabelle. Ordne jeder Angabe das passende Protokollfeld oder die Bedeutung zu.",
      rows: [
        { id: "mock-ethernet-ip-1", label: "EtherType 0x0800 bezeichnet …", accepted: ["ipv4", "ip version 4", "ein ipv4 paket"], expected: "IPv4" },
        { id: "mock-ethernet-ip-2", label: "IPv4-Protocol-Wert 6 bezeichnet …", accepted: ["tcp"], expected: "TCP" },
        { id: "mock-ethernet-ip-3", label: "IPv4-Protocol-Wert 17 bezeichnet …", accepted: ["udp"], expected: "UDP" },
        { id: "mock-ethernet-ip-4", label: "Ethernet-Ziel-MAC gilt bis …", accepted: ["zum nächsten gerät", "zum nächsten hop", "zum naechsten geraet", "zum naechsten hop", "zum nächsten router", "zum standardgateway", "zum lokalen abschnitt", "zum nächsten gerät im lokalen netz"], expected: "zum nächsten Gerät auf dem lokalen Abschnitt" },
        { id: "mock-ethernet-ip-5", label: "Kapselungsreihenfolge von außen nach innen", accepted: ["ethernet ipv4 tcp udp anwendung", "ethernet ipv4 tcp anwendungsdaten", "ethernet ip tcp udp anwendung", "ethernet ip transport anwendung", "ethernet ipv4 udp anwendungsdaten"], expected: "Ethernet → IPv4 → TCP oder UDP → Anwendungsdaten" }
      ]
    },
    {
      id: "mock-arp",
      title: "Aufgabe 2 – ARP im lokalen Netz",
      points: 5,
      instruction: "Ein PC (192.168.10.25/24) möchte 192.168.10.80 erreichen. Die Ziel-MAC ist nicht im ARP-Cache. Ergänze den Ablauf.",
      rows: [
        { id: "mock-arp-1", label: "Gesuchte IPv4-Adresse im ARP-Request", accepted: ["192.168.10.80"], expected: "192.168.10.80" },
        { id: "mock-arp-2", label: "Ziel-MAC des lokalen ARP-Requests", accepted: ["ff:ff:ff:ff:ff:ff", "ff-ff-ff-ff-ff-ff", "broadcast", "broadcast mac"], expected: "FF:FF:FF:FF:FF:FF (Broadcast)" },
        { id: "mock-arp-3", label: "Welches Gerät antwortet mit seiner MAC?", accepted: ["192.168.10.80", "der rechner mit 192.168.10.80", "der zielrechner", "der rechner mit der gesuchten ip"], expected: "Das Gerät mit der IPv4-Adresse 192.168.10.80" },
        { id: "mock-arp-4", label: "Welche Zuordnung kann im Cache gespeichert werden?", accepted: ["192.168.10.80 zu mac", "ipv4 zu mac", "ip zu mac", "ip adresse zu mac adresse", "ipv4 adresse zu mac adresse"], expected: "IPv4-Adresse → MAC-Adresse" },
        { id: "mock-arp-5", label: "Bei einem Ziel außerhalb des LANs wird zunächst die MAC von … gesucht", accepted: ["gateway", "standardgateway", "router", "dem nächsten router", "dem standardgateway", "der gateway"], expected: "dem Standardgateway / nächsten Router" }
      ]
    },
    {
      id: "mock-data-path",
      title: "Aufgabe 3 – Datenweg zum Internetserver",
      points: 5,
      instruction: "Ein PC mit 192.168.1.25 sendet an den entfernten Server 203.0.113.8. Sein Gateway hat die IP 192.168.1.1 und die MAC 02:00:00:00:01:01. Es findet kein NAT statt. Ergänze die Tabelle für den ersten Ethernet-Abschnitt.",
      rows: [
        { id: "mock-path-1", label: "IPv4-Quelladresse", accepted: ["192.168.1.25"], expected: "192.168.1.25 (PC)" },
        { id: "mock-path-2", label: "IPv4-Zieladresse", accepted: ["203.0.113.8"], expected: "203.0.113.8 (Server)" },
        { id: "mock-path-3", label: "Ethernet-Ziel-MAC des ersten Rahmens", accepted: ["02:00:00:00:01:01", "02-00-00-00-01-01"], expected: "02:00:00:00:01:01 (Gateway)" },
        { id: "mock-path-4", label: "Bleibt die IP-Zieladresse beim Weiterleiten im einfachen Beispiel gleich?", accepted: ["ja", "ja, 203.0.113.8", "ja ohne nat", "ja, ohne nat"], expected: "Ja, 203.0.113.8 (hier ohne NAT)" },
        { id: "mock-path-5", label: "Was wird am Router für den nächsten Abschnitt neu erstellt?", accepted: ["ethernet rahmen", "link layer rahmen", "layer 2 rahmen", "der ethernet rahmen"], expected: "Ein neuer Ethernet-/Link-Layer-Rahmen" }
      ]
    },
    {
      id: "mock-csma",
      title: "Aufgabe 4 – CSMA/CD und CSMA/CA",
      points: 5,
      instruction: "Trage das passende Zugriffsverfahren (CSMA/CD oder CSMA/CA) ein und beschreibe den Umgang mit Kollisionen.",
      rows: [
        { id: "mock-csma-1", label: "Typisch für WLAN", accepted: ["csma/ca", "ca"], expected: "CSMA/CA" },
        { id: "mock-csma-2", label: "Klassisches geteiltes Halbduplex-Ethernet", accepted: ["csma/cd", "cd"], expected: "CSMA/CD" },
        { id: "mock-csma-3", label: "CD bedeutet …", accepted: ["collision detection", "kollisionserkennung", "kollision erkennen"], expected: "Collision Detection (Kollisionserkennung)" },
        { id: "mock-csma-4", label: "CA bedeutet …", accepted: ["collision avoidance", "kollisionsvermeidung", "kollisionen vermeiden"], expected: "Collision Avoidance (Kollisionsvermeidung)" },
        { id: "mock-csma-5", label: "Modernes geschaltetes Vollduplex-Ethernet braucht CSMA/CD normalerweise?", accepted: ["nein", "nein, normalerweise nicht", "normalerweise nicht"], expected: "Nein, normalerweise nicht" }
      ]
    },
    {
      id: "mock-transport",
      title: "Aufgabe 5 – TCP oder UDP? Begründe deine Wahl.",
      points: 6,
      instruction: "Schreibe für beide Fälle eine kurze Begründung. Markiere danach im Selbstcheck die Kriterien, die deine Antwort erfüllt. Die Texte werden nicht automatisch sprachlich bewertet.",
      responses: [
        {
          id: "mock-transport-file",
          label: "a) Eine Datei soll vollständig und in richtiger Reihenfolge ankommen. Welches Transportprotokoll passt besser? Begründe mit mindestens zwei Eigenschaften.",
          placeholder: "Protokoll nennen und Zuverlässigkeit/Reihenfolge erklären …",
          modelAnswer: "TCP passt besser: Es stellt eine Verbindung her und nutzt unter anderem Sequenznummern, Bestätigungen und Wiederholungen, damit Daten zuverlässig und geordnet an die Anwendung übergeben werden.",
          criteria: ["Nennt TCP.", "Erklärt geordnete Zustellung/Reihenfolge.", "Erklärt Zuverlässigkeit, Bestätigungen oder Wiederholungen."]
        },
        {
          id: "mock-transport-live",
          label: "b) Bei einem Live-Audiostream sind verspätete Daten oft weniger nützlich als aktuelle. Welches Protokoll kann passen? Nenne auch einen Nachteil.",
          placeholder: "Protokoll nennen, Zeitbezug und fehlende Garantie erläutern …",
          modelAnswer: "UDP kann passen, weil nicht erst auf die erneute Übertragung verspäteter Daten gewartet werden muss. UDP garantiert selbst aber weder Zustellung noch Reihenfolge; falls die Anwendung das braucht, muss sie selbst dafür sorgen.",
          criteria: ["Nennt UDP als passende Möglichkeit.", "Begründet die Wahl mit Echtzeit/Verspätung.", "Nennt fehlende Zustell- oder Reihenfolgegarantie."]
        }
      ]
    },
    {
      id: "mock-ipv4",
      title: "Aufgabe 6 – IPv4-Header und Subnetz",
      points: 8,
      instruction: "Bearbeite die Tabelle zum IPv4-Header und ermittle anschließend die Kenndaten des Netzes 192.168.1.70/26.",
      rows: [
        { id: "mock-ipv4-1", label: "Länge einer IPv4-Adresse", accepted: ["32 bit", "32"], expected: "32 Bit" },
        { id: "mock-ipv4-2", label: "Feld Protocol = 6", accepted: ["tcp"], expected: "TCP" },
        { id: "mock-ipv4-3", label: "Feld Protocol = 17", accepted: ["udp"], expected: "UDP" },
        { id: "mock-ipv4-4", label: "Netzwerkadresse von 192.168.1.70/26", accepted: ["192.168.1.64", "192.168.1.64/26"], expected: "192.168.1.64" },
        { id: "mock-ipv4-5", label: "Broadcastadresse des /26-Netzes", accepted: ["192.168.1.127"], expected: "192.168.1.127" },
        { id: "mock-ipv4-6", label: "Anzahl nutzbarer Hostadressen im üblichen /26-Netz", accepted: ["62", "62 hosts", "62 hostadressen"], expected: "62 (64 insgesamt minus Netzwerk- und Broadcastadresse)" },
        { id: "mock-ipv4-7", label: "Was geschieht mit der TTL an jedem Router?", accepted: ["wird um 1 verringert", "um 1 verringert", "wird pro router um 1 verringert", "wird verringert"], expected: "Sie wird um mindestens 1 verringert." },
        { id: "mock-ipv4-8", label: "Was geschieht, wenn die TTL beim Weiterleiten null erreicht?", accepted: ["paket wird verworfen", "wird verworfen", "das paket wird verworfen", "router verwirft das paket"], expected: "Das Paket wird verworfen." }
      ]
    }
  ]
};
