# TicketApp - Twig (Static + PHP index)

## Run
From the Twig folder run:
```
php -S localhost:8000 -t .
```
Open http://localhost:8000/

## Notes
- The site uses localStorage keys `ticketapp_users`, `ticketapp_session`, and `tickets` for persistence.
- Signup stores user and logs in; Login validates stored users.
