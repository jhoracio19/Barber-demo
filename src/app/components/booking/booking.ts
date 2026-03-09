import { Component } from '@angular/core';

@Component({
  selector: 'app-booking',
  imports: [],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {
  sendToWhatsApp(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;

    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;
    const service = (form.elements.namedItem('service') as HTMLSelectElement).value;
    const date = (form.elements.namedItem('date') as HTMLInputElement).value;
    const time = (form.elements.namedItem('time') as HTMLInputElement).value;

    const message = `Hola, quiero reservar una cita:

Nombre: ${name}
Teléfono: ${phone}
Servicio: ${service}
Fecha: ${date}
Hora: ${time}`;

    const encodedMessage = encodeURIComponent(message);

    const barberPhone = '5212220000000'; // cambia por el número real

    const url = `https://wa.me/${barberPhone}?text=${encodedMessage}`;

    window.open(url, '_blank');
  }
}
