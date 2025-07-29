package com.universe.contoller;

import com.universe.model.Admin;
import com.universe.service.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin(origins="http://localhost:4200")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;

    @PostMapping(path="/admins")
    public ResponseEntity<Void> addAdmin(@RequestBody Admin admin) {
        adminRepository.save(admin);
        return ResponseEntity.noContent().build();
    }

    @PutMapping(path="/admins/{id}")
    public ResponseEntity<Void> updateAdmin(@RequestBody Admin admin, @PathVariable("id") Long id) {
        Optional<Admin> retrieved = adminRepository.findById(id);
        if (retrieved.isPresent())
            adminRepository.save(admin);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/admins/{id}")
    public ResponseEntity<Void> deleteAdmin(@PathVariable("id") Long id) {
        if (!adminRepository.existsById(id)) {
            return ResponseEntity.notFound().build(); // 404
        }
        adminRepository.deleteById(id);
        return ResponseEntity.ok().build(); // 200
    }


    @GetMapping("/admins")
    public ResponseEntity<Iterable<Admin>> getAdmins() {
        Iterable<Admin> admins = adminRepository.findAll();
        if (!admins.iterator().hasNext()) {
            return ResponseEntity.noContent().build(); // 204 No Content
        }
        return ResponseEntity.ok(admins); // 200 OK + JSON array
    }

    @GetMapping(path="/admins/{id}")
    public ResponseEntity<Admin> getAdmin(@PathVariable("id") Long id) {
        return adminRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

}

