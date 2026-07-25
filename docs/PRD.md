# PRD — PRANA

### Yoga & Mindfulness Platform

Version: 1.0

---

# 1. Product Overview

## Vision

PRANA is a wellness platform that connects yoga practitioners with yoga studios, making it easy to discover classes, book sessions, and build a consistent yoga practice.

The platform also provides studios with tools to manage schedules, students, workshops, and attendance while giving administrators full platform oversight.

---

## Mission

Help people build healthier lives through yoga while making studio management simple and accessible.

---

# 2. Users

There are three user roles.

## 1. Student

People looking for yoga classes.

Primary goals:

* Discover nearby yoga studios
* Book yoga classes
* Track their yoga journey
* Leave reviews
* Save favorite studios

---

## 2. Studio

Yoga studios or independent instructors.

Primary goals:

* Publish classes
* Manage bookings
* Manage students
* Promote workshops
* Receive reviews

---

## 3. Administrator

Platform management.

Primary goals:

* Monitor platform health
* Moderate content
* Manage users
* Suspend abusive accounts
* Access analytics

---

# 3. Platforms

* iOS
* Android

Future:

* Web Dashboard for Studios
* Admin Dashboard

---

# 4. Localization

Languages

* English
* Portuguese (Brazil)

Theme

* Light Mode
* Dark Mode

---

# 5. Authentication

Students can:

* Sign Up
* Login
* Forgot Password
* Continue with Google
* Continue with Apple (iOS)

Studios:

* Studio Registration
* Verification process
* Login

Admin:

* Internal login only

---

# 6. Student Features

## Home

Shows

* Recommended studios
* Nearby studios
* Upcoming bookings
* Recently viewed studios
* Workshops

---

## Discover

Search bar

Search by:

* Studio name
* City
* Neighborhood
* Instructor

Location permission.

Nearby search.

Radius filter.

Example:

* 5 km
* 10 km
* 20 km
* 50 km

Other filters:

* Beginner
* Advanced
* Meditation
* Vinyasa
* Hatha
* Yin
* Workshops
* Open today

Sorting

* Distance
* Rating
* Newest
* Most Popular

---

## Studio Details

A studio page contains

Gallery

Studio description

Amenities

Examples

* Wi-Fi
* Parking
* Air conditioning
* Shower
* Locker
* Wheelchair accessible
* Café
* Equipment included

Location

Phone

Website

Opening hours

Share button

Favorite button

Call button

WhatsApp button

Navigation button (Google Maps / Apple Maps)

Average rating

Reviews

Upcoming classes

Upcoming workshops

---

## Schedule

Calendar view.

Selecting a day displays all available classes.

Each class card contains:

Class name

Instructor

Start time

End time

Available spots

Total capacity

Difficulty

Category

Booking button

If full:

Join Waitlist

---

## Booking

Student can

Book class

Cancel booking

Join waitlist

Leave waitlist

Receive reminders

Receive confirmation

Receive cancellation confirmation

Receive notification when

A spot becomes available

Bookings open

Workshop registration opens

---

## Reviews

After attending a class

Student can

Give rating

Write review

Upload photos (future)

---

## Favorites

Save studios.

Quick access.

---

## Notifications

Booking reminders

Waitlist updates

Workshop announcements

Studio announcements

App updates

---

## Profile

Personal information

Photo

Name

Email

Phone

Emergency contact (future)

Language

Theme

Location permission

Notification preferences

Delete account

Help Center

Terms

Privacy Policy

Logout

---

## Practice Statistics

Instead of "Check-ins", create a more yoga-inspired concept.

Possible names:

* Practice Journey ⭐
* Practice Flow ⭐⭐⭐
* Sessions Completed
* Mindful Sessions
* Sacred Steps
* Flow Count
* Yoga Journey
* Practice Streak
* Lotus Points
* Inner Journey

Metrics:

Classes attended

Current streak

Longest streak

Favorite studio

Favorite instructor

Total practice hours

Achievements

---

# 7. Studio Features

## Studio Profile

Studio logo

Cover image

Gallery

Description

Amenities

Website

Instagram

Facebook

Phone

WhatsApp

Address

Location

Business hours

---

## Schedule Management

Calendar

Create classes

Edit classes

Delete classes

Recurring classes

Exceptions

Holiday closures

---

## Class

Fields

Title

Description

Instructor

Start

End

Capacity

Difficulty

Category

Room

Booking window

Waitlist enabled

---

## Workshops

Separate from regular classes.

Different color on calendar.

Different icon.

Can contain

Price

Maximum participants

Registration deadline

Description

Guest instructor

---

## Students

See participants

Remove participant

Add participant manually

Check attendance

Export attendance

---

## Booking Management

Approve bookings (optional)

Cancel booking

Move waitlist

Close class

---

## Reviews

Reply to reviews

Report abusive reviews

---

## Notifications

Receive

New bookings

Cancellations

Reviews

Workshop registrations

---

## Studio Settings

Language

Theme

Notifications

Delete account

Help Center

---

# 8. Administrator Features

## Dashboard

KPIs

Total Students

Total Studios

Total Bookings

Daily Active Users

Monthly Active Users

Average Rating

Most Popular Studios

Most Popular Classes

---

## User Management

Search users

Suspend account

Ban account

Restore account

Delete account

View reports

---

## Studio Management

Approve studio

Reject studio

Suspend studio

Feature studio

Review complaints

---

## Analytics

Growth

Bookings

Retention

Most searched cities

Popular categories

Heat map

---

## Content Moderation

Reviews

Reported users

Reported studios

Spam detection

---

# 9. Notifications

Push Notifications

Email (future)

Examples

Booking confirmed

Booking canceled

Waitlist available

Workshop reminder

New review

Studio message

---

# 10. Search

Search by

Studio

Instructor

City

Neighborhood

Class type

Filters

Distance

Amenities

Rating

Open now

Workshops

---

# 11. Permissions

Student

Location

Notifications

Camera (future)

Photo Library (future)

Calendar (future)

Studio

Location

Notifications

Admin

No mobile permissions required

---

# 12. Non-Functional Requirements

Performance

* Fast loading
* Offline cache for recent data
* Smooth animations

Accessibility

* WCAG AA
* Dynamic font size
* Screen reader support

Security

* JWT Authentication
* Encrypted passwords
* Role-based permissions
* GDPR/LGPD compliance

---

# 13. Future Features

* Online yoga classes
* Live streaming
* Teacher profiles
* Membership subscriptions
* Apple Health
* Google Fit
* Garmin
* Strava integration
* Apple Watch
* Wear OS
* Meditation timer
* Breath exercises
* AI recommendations
* Personalized yoga plans
* Community groups
* Challenges
* Badges
* Rewards system

---

## Algumas sugestões de produto

Há algumas oportunidades interessantes que podem diferenciar o PRANA de um "Wellhub para yoga":

* **Check-in por QR Code**: ao chegar ao estúdio, o aluno escaneia um QR Code para confirmar presença. Isso evita faltas registradas incorretamente.
* **Lista de espera automática**: quando alguém cancela uma aula lotada, a vaga é oferecida automaticamente ao primeiro da fila, com um tempo limite para aceitar.
* **Perfil dos instrutores**: em vez de mostrar apenas o nome do professor na aula, permitir visualizar biografia, certificações, especialidades e outras aulas ministradas.
* **Agenda pessoal integrada**: opção de adicionar uma aula confirmada ao calendário do celular (Google Calendar ou Apple Calendar).
* **Sistema de conquistas**: em vez de um simples contador de check-ins, usar um conceito alinhado ao universo do yoga, como *Practice Flow*, com marcos por consistência, horas praticadas e diferentes estilos experimentados.
* **Workshops em destaque**: separar visualmente workshops das aulas regulares usando uma cor e um ícone específicos no calendário, como você sugeriu, para facilitar a descoberta de eventos especiais.