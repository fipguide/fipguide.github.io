---
title: "{{ .File.ContentBaseName | title }}" # Change the title to the name of the booking platform
description: "" # Add a description for the booking platform
params:
  classes:
    # Define classes and prices for the corresponding reservations.
    # Make sure that each class exists under `booking.classes` in i18n.
    first: "X.XX€"
    second: "X.XX€"
  fip_50: true # Define if FIP 50 Tickets can be booked with this booking platform
  fip_75: true # Define if FIP 75 Tickets can be booked with this booking platform
  fip_global_fare: true # Define if FIP Global Fare tickets can be booked with this booking platform
  reservations: true # Define if reservations can be booked with this booking platform
  booking_link: "https://example.com" # Add a link to the booking platform
  additional_info_link: "https://example.com/additional-info" # Add a link with additional information
  type: "onsite" # Accepted types are: website, online, onsite, phone, email, socialmedia and machine
updates: []
---

{{% booking-section "fip_50" %}}

## FIP 50 Tickets

<!--
    Explain the steps for booking FIP 50 Tickets with this booking platform.
    Remove this booking section if it is not relevant.
-->

{{% /booking-section %}}

{{% booking-section "fip_75" %}}

## FIP 75 Tickets

<!--
    Explain the steps for booking FIP 75 Tickets with this booking platform.
    Remove this booking section if it is not relevant.
-->

{{% /booking-section %}}

{{% booking-section "fip_global_fare" %}}

## FIP Global Fare

<!--
    Explain the steps for booking FIP Global Fares with this booking platform.
    Remove this booking section if it is not relevant.
-->

{{% /booking-section %}}

{{% booking-section "reservations" %}}

## Reservations

<!--
    Explain the steps for booking reservations with this booking platform.
    Remove this booking section if it is not relevant.
-->

{{% /booking-section %}}
