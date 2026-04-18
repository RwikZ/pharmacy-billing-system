package com.pharmacy.pharmacy_backend.controller;

import com.pharmacy.pharmacy_backend.entity.Bill;
import com.pharmacy.pharmacy_backend.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "http://localhost:3000")
public class BillController {

    @Autowired
    private BillService billService;

    @GetMapping
    public List<Bill> getAllBills() {
        return billService.getAllBills();
    }

    @PostMapping
    public Bill createBill(@RequestBody Map<String, Object> request) {
        Long customerId = Long.valueOf(request.get("customerId").toString());
        List<Integer> medicineIdInts = (List<Integer>) request.get("medicineIds");
        List<Long> medicineIds = medicineIdInts.stream().map(Long::valueOf).toList();
        List<Integer> quantities = (List<Integer>) request.get("quantities");
        return billService.createBill(customerId, medicineIds, quantities);
    }
}