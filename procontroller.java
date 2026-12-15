
package com.example.demo.proController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.proEntity.proentity;
import com.example.demo.proService.proservice;

@RestController
@RequestMapping("/product")
public class procontroller {

    @Autowired
    proservice ser;

    @PostMapping("/insert")
    public String productinsert(@RequestBody proentity i) {
        return ser.insertproduct(i);
    }

    @GetMapping("/view")
    public List<proentity> productview() {
        return ser.productview();
    }

    @PutMapping("/update")
    public String productupdate(@RequestBody proentity i) {
        return ser.updateproduct(i);
    }

    @DeleteMapping("/delete/{id}")
    public String productdelete(@PathVariable int id) {
        return ser.deleteproduct(id);
    }
}
