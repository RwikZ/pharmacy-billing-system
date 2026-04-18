package com.pharmacy.pharmacy_backend.service;

import com.pharmacy.pharmacy_backend.entity.*;
import com.pharmacy.pharmacy_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BillService {

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    public Bill createBill(Long customerId, List<Long> medicineIds, List<Integer> quantities) {
        Customer customer = customerRepository.findById(customerId).orElseThrow();

        Bill bill = new Bill();
        bill.setCustomer(customer);
        bill.setBillDate(LocalDateTime.now());

        double total = 0;
        List<BillItem> items = new java.util.ArrayList<>();

        for (int i = 0; i < medicineIds.size(); i++) {
            Medicine medicine = medicineRepository.findById(medicineIds.get(i)).orElseThrow();
            int qty = quantities.get(i);
            double subtotal = medicine.getPrice() * qty;
            total += subtotal;

            BillItem item = new BillItem();
            item.setBill(bill);
            item.setMedicine(medicine);
            item.setQuantity(qty);
            item.setUnitPrice(medicine.getPrice());
            item.setSubtotal(subtotal);
            items.add(item);
        }

        bill.setTotalAmount(total);
        bill.setBillItems(items);
        return billRepository.save(bill);
    }
}