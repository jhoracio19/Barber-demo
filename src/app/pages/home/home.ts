import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { Gallery } from '../../components/gallery/gallery';
import { Booking } from '../../components/booking/booking';
import { Location } from '../../components/location/location';
import { WhatsappButton } from '../../components/whatsapp-button/whatsapp-button';
import { Footer } from '../../components/footer/footer';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',
  imports: [Hero, Services, Gallery, Booking, Location, WhatsappButton, Footer, Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
