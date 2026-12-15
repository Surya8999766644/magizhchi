
package com.example.demo.proService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.proEntity.proentity;
import com.example.demo.proRepo.prorepo;

@Service
public class proservice {

    @Autowired
    prorepo repo;

    public String insertproduct(proentity i) {
        repo.save(i);
        return "Product inserted successfully";
    }

    public List<proentity> productview() {
        return repo.findAll();
    }

    public String updateproduct(proentity i) {
        repo.save(i);
        return "Product updated successfully";
    }

    public String deleteproduct(int id) {

        if(repo.existsById(id)) {
            repo.deleteById(id);
            return "Product deleted successfully";
        } else {
            return "Product not found";
        }
    }
}
