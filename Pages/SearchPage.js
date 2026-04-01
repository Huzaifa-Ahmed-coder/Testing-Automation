export class SearchPage {
  constructor(page) {
    this.page = page;
    this.location = page.locator('#location');
    this.hotel = page.locator('#hotels');
    this.roomType = page.locator('#room_type');
    this.rooms = page.locator('#room_nos');
    this.checkIn = page.locator('#datepick_in');
    this.checkOut = page.locator('#datepick_out');
    this.adults = page.locator('#adult_room');
    this.children = page.locator('#child_room');
    this.searchBtn = page.locator('#Submit');
  }

  async searchHotel(data) {
    await this.location.selectOption({ label: data.location });
    await this.hotel.selectOption({ label: data.hotel ?? data.hotels });
    await this.roomType.selectOption({ label: data.roomType ?? data.room_type });
    await this.rooms.selectOption({ label: data.numberOfRooms ?? data.room_nos });
    await this.checkIn.fill(data.checkInDate ?? data.datepick_in);
    await this.checkOut.fill(data.checkOutDate ?? data.datepick_out);
    await this.adults.selectOption({ label: data.adultsPerRoom ?? data.adult_room });

    if (data.childrenPerRoom) {
      await this.children.selectOption({ label: data.childrenPerRoom });
    }

    await this.searchBtn.click();
  }
}
