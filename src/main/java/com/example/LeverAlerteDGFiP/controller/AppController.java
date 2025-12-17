package com.example.LeverAlerteDGFiP.controller;

import com.example.LeverAlerteDGFiP.entity.RecordRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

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

    // This endpoint handles the AJAX request from the modal
    @PostMapping("/api/alerte/lever")
    @ResponseBody
    public ResponseEntity<?> handleAlerte(@RequestBody Map<String, String> data) {
        // Process data: data.get("spi"), data.get("siren"), etc.
        System.out.println("Alerte levée pour: " + data.get("spi"));

        // Return success status to the browser
        return ResponseEntity.ok().body(Map.of("status", "success"));
    }
}
