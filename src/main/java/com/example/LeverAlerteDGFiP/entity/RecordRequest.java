package com.example.LeverAlerteDGFiP.entity;

public class RecordRequest {
    private String firstName;
    private String lastName;
    private String spi;
    private String siren;
    private String shon;
    private String dat; // Use String or LocalDate

    public RecordRequest(){

    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getSpi() {
        return spi;
    }

    public void setSpi(String spi) {
        this.spi = spi;
    }

    public String getSiren() {
        return siren;
    }

    public void setSiren(String siren) {
        this.siren = siren;
    }

    public String getShon() {
        return shon;
    }

    public void setShon(String shon) {
        this.shon = shon;
    }

    public String getDat() {
        return dat;
    }

    public void setDat(String dat) {
        this.dat = dat;
    }
}
