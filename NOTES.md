# Notes

## Task 1

The intent of the current DB is to have a 1-Many relation between Users and Bookings and a 1-Many relation between Parcs and Bookings. The idea here makes sense from a modelling perspective however the bookings table lacks any constraints to leverage the benefits of a relational DB. The user and parc columns within the bookings table should be foreign keys to their intended tables.

The id field could be set to a UUID type explicitly (although the seed for parcs is a number the FK in bookings is a UUID so I am assuming that all id's should UUID) to leverage the native postgres type.

In combination with the above you can also make the id get auto gen'd to remove the PK control from the app entirely

Users name could be split into first and last names.

Parc could have an address column(s).

The booking date could use one of the native postgres date types.

Comments on the booking could be represented as a string array to better capture a list of comments through the booking lifecycle.

The current api doesn't support it however it seems like a fair assumption to make that people would want to lookup parcs by name so you could add an index here to speed up those queries if they will be used sufficiently. This could also extend to user queries by email etc.

