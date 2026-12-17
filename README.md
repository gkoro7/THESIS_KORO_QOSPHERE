# QoSphere

Διαδικτυακή εφαρμογή επιλογής web services βάσει ποιότητας υπηρεσίας (QoS), στο πλαίσιο της πτυχιακής εργασίας
«Εντοπισμός και επιλογή Web Services με εξασφάλιση Ιδιωτικότητας και QoS – Software as a Service»
(Πανεπιστήμιο Πειραιώς, Τμήμα Πληροφορικής).

Ο χρήστης ορίζει με ρυθμιστικά τις επιθυμητές τιμές για έξι κριτήρια QoS (χρόνος απόκρισης, καθυστέρηση,
διαθεσιμότητα, ποσοστό επιτυχίας, αξιοπιστία, ρυθμαπόδοση) και η εφαρμογή επιστρέφει τις υπηρεσίες που πλησιάζουν
περισσότερο σε αυτές (κανονικοποίηση min-max και απόσταση Manhattan). Τα δεδομένα προέρχονται από το σύνολο QWS 2.0
(2.383 μοναδικές υπηρεσίες μετά την αφαίρεση διπλοτύπων).

## Δομή

```
qos-web-service-selector/
├── backend/    Spring Boot (Java 25), REST API, PostgreSQL
└── frontend/   React 19 + Vite
```

## Προαπαιτούμενα

| Εργαλείο | Έκδοση |
|---|---|
| JDK | 25 (όπως ορίζεται στο `backend/pom.xml`) |
| PostgreSQL | 14 ή νεότερη |
| Node.js | 22 LTS ή νεότερη (με npm) |
| Λογαριασμός email με SMTP | π.χ. Gmail με κωδικό εφαρμογής (για την αποστολή του OTP) |

Το Maven δεν χρειάζεται εγκατάσταση, γιατί το project περιλαμβάνει Maven Wrapper (`mvnw`, `mvnw.cmd`).

## 1. Βάση δεδομένων

Δημιούργησε μια κενή βάση με όνομα `qosdb`:

```sql
CREATE DATABASE qosdb;
```

Οι πίνακες δημιουργούνται αυτόματα από το Hibernate και το σύνολο QWS εισάγεται κατά την πρώτη εκκίνηση του backend.

## 2. Backend

Όρισε τις μεταβλητές περιβάλλοντος και ξεκίνησε την εφαρμογή.

| Μεταβλητή | Περιγραφή | Προεπιλογή |
|---|---|---|
| `JWT_SECRET` | Κλειδί υπογραφής των JWT (Base64) | (υποχρεωτική) |
| `MAIL_USERNAME` | Διεύθυνση email αποστολέα | (υποχρεωτική) |
| `MAIL_PASSWORD` | Κωδικός εφαρμογής SMTP | (υποχρεωτική) |
| `DB_URL` | JDBC διεύθυνση της βάσης | `jdbc:postgresql://localhost:5432/qosdb` |
| `DB_USERNAME` | Χρήστης της βάσης | `postgres` |
| `DB_PASSWORD` | Κωδικός της βάσης | `postgres` |

Windows (PowerShell):

```powershell
cd backend
$bytes = New-Object byte[] 64; [Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$env:MAIL_USERNAME = "το-email-σου@gmail.com"
$env:MAIL_PASSWORD = "κωδικός-εφαρμογής"
.\mvnw.cmd spring-boot:run
```

Linux / macOS:

```bash
cd backend
export JWT_SECRET=$(openssl rand -base64 64)
export MAIL_USERNAME="το-email-σου@gmail.com"
export MAIL_PASSWORD="κωδικός-εφαρμογής"
./mvnw spring-boot:run
```

Το backend ακούει στη θύρα **8080**.

## 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Η εφαρμογή ανοίγει στη διεύθυνση **http://localhost:5173**. Το CORS του backend επιτρέπει μόνο αυτή την προέλευση.
Η διεύθυνση του backend (`http://localhost:8080`) είναι γραμμένη στο `frontend/src/services/api.js`.

## Έλεγχος λειτουργίας

1. Ανοίγοντας το `http://localhost:8080/api/selection/ranges` πρέπει να επιστρέφεται JSON με τα όρια των έξι κριτηρίων.
2. Στο `http://localhost:5173` επίλεξε «Continue as Guest». Αναζήτησε με τα ρυθμιστικά και πάτα «Search».
3. Για εγγραφή: «Register», συμπλήρωσε τα στοιχεία και εισήγαγε τον κωδικό που θα σταλεί στο email σου.

## Περιορισμοί

Η εφαρμογή εκτελείται τοπικά και δεν έχει αναπτυχθεί σε δημόσιο εξυπηρετητή. Δεν περιλαμβάνει αυτοματοποιημένα tests.
Για δημόσια λειτουργία χρειάζονται HTTPS, ρύθμιση των διευθύνσεων του backend στο frontend και όριο προσπαθειών για τον OTP.

## Δεδομένα

Το QWS 2.0 (Al-Masri & Mahmoud) περιλαμβάνεται στο `backend/src/main/resources/qws2.csv`.
