#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int n;
    cin >> n;
    int sumVal = 0;
    for(int i = 1; i <= 100; i++){
        sumVal += i;
        if(sumVal >= n){
            cout << i;
            break;
        }
    }
    return 0;
}