
package com.example.demo.proRepo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.proEntity.proentity;

@Repository
public interface prorepo extends JpaRepository<proentity, Integer> {

}
