package com.example.LeverAlerteDGFiP.controller;

import com.example.LeverAlerteDGFiP.entity.RecordRequest;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class AppController {

    @GetMapping("/")
    public String index(Model model) {
        // Prepare an empty object for the form
        model.addAttribute("record", new RecordRequest());
        return "index"; // Looks for index.html in src/main/resources/templates/
    }

    @PostMapping("/enregistrer")
    public String enregistrer(@ModelAttribute("record") RecordRequest record) {
        // Logic to save data
        System.out.println("Enregistrement de: " + record.getLastName());
        return "redirect:/?success";
    }
}
